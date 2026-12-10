import { test, expect} from '@playwright/test';
test('belajar automation get detail user', async ({ request }) => {
    // deklarasi response untuk menerima get request dari endpoint
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1')

    // validasi status code - HTTP validation
    expect(response.status()).toBe(200);

    // deklarasi response = responsejson
    const responseBody = await response.json();

    // validasi response body
    expect (responseBody.id).toBe(1);
    expect(responseBody.name).toBeTruthy();
    expect(responseBody.username).toBeTruthy();
    expect(responseBody.email).toBe('Sincere@april.biz');
    expect(responseBody.address.city).toBe('Gwenborough');
    expect(responseBody.company.name).toBe('Romaguera-Crona');

})