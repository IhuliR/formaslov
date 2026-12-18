import pytest
from fastapi.testclient import TestClient

from app.core.config import get_settings
from app.main import app


@pytest.fixture
def archive_client(monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setenv('ARCHIVE_MODE', 'true')
    get_settings.cache_clear()
    with TestClient(app) as client:
        yield client
    get_settings.cache_clear()


def assert_archive_response(response) -> None:
    assert response.status_code == 403
    assert response.json()['detail'] == (
        'Formaslov работает в демонстрационном режиме. '
        'Изменение данных отключено.'
    )
    assert response.json()['code'] == 'archive_mode'


def test_archive_mode_keeps_read_only_routes_available(
    archive_client: TestClient,
) -> None:
    health = archive_client.get('/health')
    assert health.status_code == 200
    assert health.json() == {'status': 'ok'}

    assert archive_client.get('/docs').status_code == 200
    assert archive_client.get('/openapi.json').status_code == 200
    assert archive_client.get('/api/v1/documents/').status_code == 401


@pytest.mark.parametrize(
    ('path', 'request_kwargs'),
    [
        (
            '/api/v1/users/',
            {'json': {'username': 'blocked', 'password': 'Blocked-42!'}},
        ),
        (
            '/api/v1/jwt/create/',
            {'json': {'username': 'blocked', 'password': 'Blocked-42!'}},
        ),
        (
            '/api/v1/documents/',
            {'files': {'content': (None, 'private text')}},
        ),
        (
            '/api/v1/documents/upload/',
            {'files': {'file': ('private.txt', b'private text')}},
        ),
        (
            '/api/v1/imports/',
            {'files': {'file': ('private.zip', b'private archive')}},
        ),
        (
            '/api/v1/exports/',
            {'json': {'document_id': 1, 'format': 'json'}},
        ),
        (
            '/api/v1/labels/',
            {'json': {'name': 'blocked', 'color': '#000000'}},
        ),
        (
            '/api/v1/annotations/',
            {'json': {'document': 1, 'label': 1, 'start': 0, 'end': 1}},
        ),
    ],
)
def test_archive_mode_blocks_direct_create_requests(
    archive_client: TestClient,
    path: str,
    request_kwargs: dict,
) -> None:
    assert_archive_response(archive_client.post(path, **request_kwargs))


@pytest.mark.parametrize('method', ['put', 'patch', 'delete'])
@pytest.mark.parametrize(
    'path',
    [
        '/api/v1/documents/1/',
        '/api/v1/labels/1/',
        '/api/v1/annotations/1/',
    ],
)
def test_archive_mode_blocks_direct_update_and_delete_requests(
    archive_client: TestClient,
    method: str,
    path: str,
) -> None:
    assert_archive_response(
        archive_client.request(method.upper(), path, json={})
    )
