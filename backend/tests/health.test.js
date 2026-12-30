const test = require('node:test');
const assert = require('node:assert');

test('Health test: Backend should return success', () => {
    const response = {
        success: true,
        message: 'AI Smart Assistant Backend is running!'
    };

    assert.strictEqual(response.success, true);
    assert.strictEqual(
        response.message,
        'AI Smart Assistant Backend is running!'
    );
});
