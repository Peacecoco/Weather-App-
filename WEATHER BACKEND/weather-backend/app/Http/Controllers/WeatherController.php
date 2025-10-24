<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http; 

class WeatherController extends Controller
{
    public function getWeather($city)
    {
        try {
            $apiKey = env('WEATHER_API_KEY');
            $url = "https://api.weatherapi.com/v1/current.json?key={$apiKey}&q={$city}";

            $response = Http::withoutVerifying()->timeout(30)->get($url);

            if ($response->failed()) {
                return response()->json([
                    'error' => 'Failed to fetch weather data',
                    'details' => $response->body(),
                ], 500);
            }

            $data = $response->json();

            return response()->json([
                'city' => $data['location']['name'],
                'temperature' => $data['current']['temp_c'],
                'humidity' => $data['current']['humidity'],
                'condition' => $data['current']['condition']['text'],
                'wind_speed' => $data['current']['wind_kph'],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Unable to fetch weather data',
                'message' => $e->getMessage(),
            ], 500);
        }
    }
}
