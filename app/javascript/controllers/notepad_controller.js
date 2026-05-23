import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["title", "body", "list", "message"]

  connect() {
    this.storageKey = "notepad_notes"
    this.loadNotes()
  }

  loadNotes() {
    this.notes = JSON.parse(localStorage.getItem(this.storageKey) || "[]")
    this.renderList()
  }

  save(event) {
    event.preventDefault()
    const title = this.titleTarget.value.trim()
    const body = this.bodyTarget.value.trim()

    if (!title && !body) {
      this.flash("Add a title or some text before saving.")
      return
    }

    const note = {
      id: Date.now(),
      title: title || "Untitled note",
      body,
      savedAt: new Date().toISOString()
    }

    this.notes.unshift(note)
    localStorage.setItem(this.storageKey, JSON.stringify(this.notes))
    this.titleTarget.value = ""
    this.bodyTarget.value = ""
    this.renderList()
    this.flash("Note saved successfully.")
  }

  clear(event) {
    event.preventDefault()
    this.titleTarget.value = ""
    this.bodyTarget.value = ""
    this.flash("Cleared the editor.")
  }

  delete(event) {
    event.preventDefault()
    const noteId = Number(event.currentTarget.dataset.noteId)
    this.notes = this.notes.filter((note) => note.id !== noteId)
    localStorage.setItem(this.storageKey, JSON.stringify(this.notes))
    this.renderList()
    this.flash("Note removed.")
  }

  renderList() {
    if (!this.hasListTarget) return

    if (this.notes.length === 0) {
      this.listTarget.innerHTML = "<p class=\"empty-state\">No saved notes yet. Start by writing a new note.</p>"
      return
    }

    this.listTarget.innerHTML = this.notes
      .map((note) => {
        const body = note.body.length > 120 ? `${note.body.slice(0, 120)}...` : note.body
        const date = new Date(note.savedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })

        return `
          <article class="note-item">
            <div class="note-item-header">
              <div>
                <strong>${this.escapeHtml(note.title)}</strong>
                <time>${date}</time>
              </div>
              <button type="button" class="note-delete" data-note-id="${note.id}" data-action="click->notepad#delete">Delete</button>
            </div>
            <p>${this.escapeHtml(body)}</p>
          </article>
        `
      })
      .join("")
  }

  flash(message) {
    if (!this.hasMessageTarget) return
    this.messageTarget.textContent = message
    this.messageTarget.classList.add("visible")
    clearTimeout(this.flashTimeout)
    this.flashTimeout = setTimeout(() => {
      this.messageTarget.classList.remove("visible")
    }, 2800)
  }

  escapeHtml(value) {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;")
  }
}
