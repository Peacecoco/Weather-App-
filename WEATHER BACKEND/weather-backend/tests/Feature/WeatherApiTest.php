<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class WeatherApiTest extends TestCase
{
    /** @test */
    public function it_returns_weather_data_for_a_valid_city()
    {
        Http::fake([
            'api.weatherapi.com/*' => Http::response([
                'current' => [
                    'temp_c' => 28,
                    'humidity' => 70,
                    'wind_kph' => 10,
                    'condition' => ['text' => 'Sunny'],
                ]
            ], 200),
        ]);

        $response = $this->get('/api/weather/Lagos');

        $response->assertStatus(200);
        $response->assertJson([
            'temperature' => 28,
            'humidity' => 70,
            'wind_speed' => 10,
            'condition' => 'Sunny',
        ]);
    }

    /** @test */
    public function it_handles_api_failure_gracefully()
    {
        Http::fake([
            'api.weatherapi.com/*' => Http::response(null, 500),
        ]);

        $response = $this->get('/api/weather/Lagos');

        $response->assertStatus(500);
        $response->assertJson([
            'error' => 'Failed to fetch weather data',
        ]);
    }
}
