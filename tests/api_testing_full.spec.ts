import { test, expect} from '@playwright/test';

const baseUrl = 'https://jsonplaceholder.typicode.com/posts/1';
test('automation API - Delete', async ({ request }) => {
    // buat payload untuk nantinya kita delete , put dan patch
    const payload = {
        id: 1,
        title: 'Saya belajar playwright untuk automation API',
        body: 'Isi body terserah mau apa aja bebas yang penting oke',
        userId: 1,
    };

    // mengambil response dari baseUrl yang sudah kita buat (payload)
    const response = await request.put(baseUrl, {
        data: payload,
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe(payload.title);
    expect(responseBody.body).toBe(payload.body);
    expect(responseBody.userId).toBe(payload.userId);
})

test('Method Delete' , async ({ request }) => {
        const response = await request.delete(baseUrl);
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        expect(responseBody).toEqual({});
});

test ('testing api automation - PATCH', async ({ request }) => {
    const response = await request.patch(baseUrl);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).toEqual({});
});