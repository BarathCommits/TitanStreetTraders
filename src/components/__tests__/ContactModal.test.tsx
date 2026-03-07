import React from "react"
import { render, screen, act } from "@testing-library/react"
import { ContactModal } from "../ContactModal"
import { ContactModalProvider, useContactModal } from "@/context/ContactModalContext"

function TestWrapper({ children }: { children: React.ReactNode }) {
  return <ContactModalProvider>{children}</ContactModalProvider>
}

function OpenModalButton() {
  const { openModal } = useContactModal()
  return (
    <button type="button" onClick={openModal}>
      Open
    </button>
  )
}

describe("ContactModal", () => {
  it("is not visible when closed", () => {
    render(
      <TestWrapper>
        <ContactModal />
      </TestWrapper>
    )
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("shows contact email when open", async () => {
    render(
      <TestWrapper>
        <OpenModalButton />
        <ContactModal />
      </TestWrapper>
    )
    await act(async () => {
      screen.getByRole("button", { name: /open/i }).click()
    })
    const dialog = await screen.findByRole("dialog")
    expect(dialog).toBeInTheDocument()
    expect(screen.getByText(/mail2me\.barath@gmail\.com/)).toBeInTheDocument()
  })

  it("has accessible title", async () => {
    render(
      <TestWrapper>
        <OpenModalButton />
        <ContactModal />
      </TestWrapper>
    )
    await act(async () => {
      screen.getByRole("button", { name: /open/i }).click()
    })
    await screen.findByRole("dialog")
    expect(screen.getByText("Contact")).toBeInTheDocument()
  })
})
