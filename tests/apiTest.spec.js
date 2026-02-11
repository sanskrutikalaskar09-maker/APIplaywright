import { test, expect } from '@playwright/test';

const baseURL = 'https://reqres.in/api/users';
const apiKey = 'reqres_bb1dd9be061542249d5e2021c45302b9';


// ================= GET =================
test('GET user', async ({ request }) => {
  const response = await request.get(`${baseURL}/2`, {
    headers: {
      "x-api-key": apiKey
    }
  });

  expect(response.status()).toBe(200);

  const text = await response.text();
  expect(text).toContain('Janet');

  console.log(await response.json());
});


// ================= POST =================
test('POST create user', async ({ request }) => {
  const response = await request.post(baseURL, {
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json"
    },
    data: {
      name: "Sanskruti",
      job: "QA Engineer"
    }
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.name).toBe("Sanskruti");
  expect(body.job).toBe("QA Engineer");

  console.log(body);
});


// ================= PUT =================
test('PUT update user', async ({ request }) => {
  const response = await request.put(`${baseURL}/2`, {
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json"
    },
    data: {
      name: "Sanskruti Updated",
      job: "Senior QA"
    }
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.name).toBe("Sanskruti Updated");
  expect(body.job).toBe("Senior QA");

  console.log(body);
});


// ================= PATCH =================
test('PATCH update user', async ({ request }) => {
  const response = await request.patch(`${baseURL}/2`, {
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json"
    },
    data: {
      job: "Automation Tester"
    }
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.job).toBe("Automation Tester");

  console.log(body);
});


// ================= RESPONSE VALIDATION =================
test('RESPONSE validation test', async ({ request }) => {
  const response = await request.get(`${baseURL}/2`, {
    headers: {
      "x-api-key": apiKey
    }
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.data.id).toBe(2);
  expect(body.data.first_name).toBe("Janet");
  expect(body.data.last_name).toBe("Weaver");
  expect(body.data.email).toContain("@reqres.in");

  console.log(body);
});



// ================= DELETE =================
test('DELETE user', async ({ request }) => {
  const response = await request.delete(`${baseURL}/2`, {
    headers: {
      "x-api-key": apiKey
    }
  });

  expect(response.status()).toBe(204);

  console.log("User deleted successfully");
});
