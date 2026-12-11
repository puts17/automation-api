import {test, expect} from '@playwright/test';

test ('latihan automation bersama GPT', async ({ request }) => {
    // payload requestBody
    const requestBody = {
        title: "QA Automation",
        body: "Learning Playwright API Testing",
        userId: 5
    }

    // ambil response dari endpoint berikut 
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: requestBody
    });

    // validasi status code 201
    expect(response.status()).toBe(201);

    // validasi reponseBody sesuai dengan request
    const responseBody = await response.json();

    // validais responseBody
    expect(responseBody.title).toBe(requestBody.title);
    expect(responseBody.body).toBe(requestBody.body);
    expect(responseBody.userId).toBe(requestBody.userId);
    expect(typeof responseBody.id).toBe(Number);

})