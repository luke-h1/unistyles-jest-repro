import React from "react";
import { render, screen } from "@testing-library/react-native";
import { ThemeUsageComponent } from "./ThemeUsageComponent";
describe("ThemeUsageComponent", () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
  });

  test("renders correctly", () => {
    render(<ThemeUsageComponent />);

    expect(screen.getByText("Unistyles repro")).toBeOnTheScreen();

    expect(screen.getByText(/const message = "Hello world"/)).toBeOnTheScreen();
    expect(screen.getByText(/console.log\(message\)/)).toBeOnTheScreen();
  });
});
