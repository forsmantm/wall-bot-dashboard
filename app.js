const mockData = {
    electricity: {
      current: "4.2 c/kWh",
      upcoming: [
        { label: "Next hour", value: "3.8 c/kWh" },
        { label: "Evening peak", value: "14.6 c/kWh" },
        { label: "Overnight low", value: "1.9 c/kWh" }
      ]
    },
    news: [
      { title: "Placeholder AI headline #1", source: "Feed A" },
      { title: "Placeholder AI headline #2", source: "Feed B" },
      { title: "Placeholder AI headline #3", source: "Feed C" }
    ],
    deals: [
      { item: "Watched Item A", price: "€49 (-25%)" },
      { item: "Watched Item B", price: "€129 (-18%)" }
    ],
    bots: [
      { name: "electricity-bot", status: "Idle (mock)" },
      { name: "ai-news-bot", status: "Idle (mock)" },
      { name: "deals-bot", status: "Idle (mock)" }
    ]
  };
  
  function updateClock() {
    const now = new Date();
    document.getElementById("clock").textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
    document.getElementById("date").textContent = now.toLocaleDateString([], {
      weekday: "long",
      month: "short",
      day: "numeric"
    });
  }
  
  function renderList(elementId, items, leftKey, rightKey) {
    const container = document.getElementById(elementId);
    container.innerHTML = "";
  
    for (const item of items) {
      const li = document.createElement("li");
      li.className = "feed-item";
      li.innerHTML = `<span>${item[leftKey]}</span><span class="feed-meta">${item[rightKey]}</span>`;
      container.appendChild(li);
    }
  }
  
  function renderDashboard(data) {
    document.getElementById("elec-current").textContent = data.electricity.current;
    renderList("elec-list", data.electricity.upcoming, "label", "value");
    renderList("news-list", data.news, "title", "source");
    renderList("deals-list", data.deals, "item", "price");
    renderList("bots-list", data.bots, "name", "status");
  }
  
  updateClock();
  setInterval(updateClock, 1000);
  renderDashboard(mockData);