import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Weather from "../Weather";

beforeEach(() => {
  global.fetch = jest.fn(); // mock fetch
});

test("renders weather data correctly after successful API call", async () => {
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({
      city: "Lagos",
      temperature: 30,
      humidity: 70,
      windSpeed: 10,
      condition: "Sunny",
    }),
  });

  render(<Weather />);

  await waitFor(() => {
    expect(screen.getByText(/30°C/i)).toBeInTheDocument();
  });

  expect(screen.getByText("Lagos")).toBeInTheDocument();
  expect(screen.getByText(/70%/i)).toBeInTheDocument();
  expect(screen.getByText(/10 Km\/h/i)).toBeInTheDocument();
});

test("shows error message when backend fails", async () => {
  global.fetch.mockRejectedValueOnce(new Error("Failed to fetch"));

  render(<Weather />);

  await waitFor(() => {
    expect(
      screen.getByText(/Unable to fetch weather data/i)
    ).toBeInTheDocument();
  });
});
