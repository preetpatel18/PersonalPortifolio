import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("renders simple lowercase white/black doodle portfolio with direct email", () => {
  render(<App />);
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading).toHaveTextContent(/preet/i);
  expect(heading).toHaveTextContent(/patel/i);

  expect(screen.getAllByText(/american express/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/ge appliances/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/swe intern/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/truthlens/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/get in touch/i)).toBeInTheDocument();
  expect(screen.getByText(/preetpatel1862@gmail\.com/i)).toBeInTheDocument();
  expect(screen.queryByAltText(/portrait/i)).not.toBeInTheDocument();
});

test("resume modal opens with full resume details", async () => {
  render(<App />);
  const resumeBtn = screen.getAllByRole("button", { name: /^resume$/i })[0];
  fireEvent.click(resumeBtn);
  expect(await screen.findByRole("dialog")).toBeInTheDocument();
  expect(screen.getByText(/preet patel — resume/i)).toBeInTheDocument();
});
