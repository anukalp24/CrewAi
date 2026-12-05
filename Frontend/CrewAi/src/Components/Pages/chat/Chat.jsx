import React from 'react'
import { useState, useEffect, useContext, useRef } from 'react'
import "./Chat.css"
import { info } from '../../../context'

const Chat = () => {
  const { userName, setuserName } = useContext(info)
  const [Chat, setChat] = useState("")
  const [error, seterror] = useState(null)
  const [loader, setloader] = useState(false)
  const [data, setdata] = useState([])
  const [message, setmessage] = useState("")
  const [title, settitle] = useState([])

  // UI only: sidebar open/close + auto scroll
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 900)
  const bottomRef = useRef(null)




  useEffect(() => {
    const getTitles = async () => {
      const req = await fetch(`http://localhost:8000/titles`, {
        method: "GET",
        credentials: "include"
      })

      const res = await req.json()
      if (req.ok) {
        settitle(res.chat)
        const savedchatId = localStorage.getItem("chatId")

        if (savedchatId){
          await getchats(savedchatId)
        }
      } else {
        setmessage(res.message)
      }
    }
    getTitles()
  }, [])





  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [data, loader])

  const handlechange = (e) => {
    setChat(e.target.value)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (Chat.trim() && !loader) handleadd()
    }
  }

  const handleadd = async () => {
    setChat("")
    try {
      if (!Chat) {
        return seterror("Message is required")
      }

      setloader(true)
      if (localStorage.getItem("chatId")) {
        // "do nothing"
      } else {
        localStorage.setItem("chatId", crypto.randomUUID())
      }
      const req = await fetch(`http://localhost:8000/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: Chat,
          chat_id: localStorage.getItem("chatId")
        }),
        credentials: "include"
      })

      const result = await req.json()

      if (req.ok) {
        setdata(result.data)
        // backend retrunign a string title
        if (result.title) {
          settitle([...title, result.title])
        }
      } else {
        seterror(result.data)
      }
    } catch (error) {
      console.log(error + "hii")
      seterror(error)
    } finally {
      setloader(false)
    }
  }

  const newChat = () => {
    setdata([]);
    setmessage("");
    seterror(null);
    setChat("");

    localStorage.setItem("chatId", crypto.randomUUID())
  }

  const getchats = async (id) => {
    const req = await fetch(`http://localhost:8000/getchats?chat_id=${id}` , {
      method: "GET",
      credentials: "include",
    })

    const res = await req.json()
    if(req.ok){
      setdata(res.data)
      seterror(null)
      setmessage("")
      localStorage.setItem("chatid" , id )
    }

    else{
      seterror(res.message)
    }
  }

  const errorText =
    typeof error === "string" ? error : error?.message || (error ? "Something went wrong" : "")

  const firstName = userName?.name?.split(" ")[0]
  const isEmpty = data.length === 0 && !loader

  return (
    <div className={`chat-app ${sidebarOpen ? "" : "sidebar-closed"}`}>
      {/* Mobile overlay */}
      <div
        className="sidebar-overlay"
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className="chat-sidebar" aria-label="Chat history">
        <div className="sidebar-header">
          <span className="sidebar-title">Chats</span>

          <button
            className="icon-button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="3.5" y="4" width="17" height="16" rx="3" />
              <path d="M9 4v16" />
            </svg>
          </button>
        </div>

        <button onClick={newChat} className="new-chat-button">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>New chat</span>
        </button>

        <div className="history-container">
          <p className="sidebar-label">YOUR CHATS</p>

          <div className="chat-list">
            {title.length > 0 ? (
              title.map((val) => (
                <button
                  onClick={() => getchats(val.chat_id)}
                  className="chat-item"
                  key={val.chat_id}
                  title={val.title}
                >
                  <svg viewBox="0 0 24 24" fill="none" className="chat-icon">
                    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
                  </svg>
                  <span className="chat-title">{val.title}</span>
                </button>
              ))
            ) : (
              <p className="empty-chats">{message || "No chats yet. Start a new one!"}</p>
            )}
          </div>
        </div>

        <div className="sidebar-bottom">
          <button className="sidebar-action">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5M12 8h.01" />
            </svg>
            <span>Help &amp; documentation</span>
          </button>
        </div>
      </aside>

      <main className="chat-main">
        {/* Shown only when sidebar is closed */}
        <button
          className="icon-button sidebar-open-button"
          aria-label="Open sidebar"
          onClick={() => setSidebarOpen(true)}
        >
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="3.5" y="4" width="17" height="16" rx="3" />
            <path d="M9 4v16" />
          </svg>
        </button>

        <section className="chat-content">
          {isEmpty ? (
            <div className="welcome-screen">
              <h1>
                What's on your mind today{firstName ? `, ${firstName}` : ""}?
              </h1>
            </div>
          ) : (
            <div className="messages">
              {data?.map((msg, index) =>
                msg.type === "human" ? (
                  <div className="message-row human" key={index}>
                    <div className="human-message">{msg.content}</div>
                  </div>
                ) : (
                  <div className="message-row ai" key={index}>
                    <div className="ai-avatar">P</div>
                    <p className="ai-message">{msg.content}</p>
                  </div>
                )
              )}

              {loader && (
                <div className="message-row ai" role="status" aria-live="polite">
                  <div className="ai-avatar pulsing">P</div>
                  <div className="typing" aria-label="Phronesis is thinking">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          )}
        </section>

        <footer className="chat-composer-area">
          {errorText && (
            <div className="chat-error" role="alert">
              <span>{errorText}</span>
              <button
                className="chat-error-close"
                aria-label="Dismiss error"
                onClick={() => seterror(null)}
              >
                ×
              </button>
            </div>
          )}

          <div className="chat-composer">
            <textarea
              value={Chat}
              onChange={handlechange}
              onKeyDown={handleKeyDown}
              placeholder="Message Phronesis..."
              rows="1"
              aria-label="Message Phronesis"
            />

            <div className="composer-toolbar">
              <div className="composer-left">
                <button className="composer-tool" aria-label="Attach file">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>

              <div className="composer-right">
                <span className="composer-hint">Enter to send · Shift+Enter for new line</span>

                <button
                  disabled={!Chat.trim() || loader}
                  onClick={handleadd}
                  className="send-button"
                  aria-label="Send message"
                >
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 19V5m-6 6 6-6 6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <p className="composer-disclaimer">
            Phronesis can make mistakes. Verify important information.
          </p>
        </footer>
      </main>
    </div>
  )
}

export default Chat