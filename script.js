document.addEventListener('DOMContentLoaded', () => {
    const eventList = document.getElementById('event-list');
    
    // Placeholder events - replace with real fetch logic later
    const initialEvents = [
        { title: 'Tech Conference 2026', date: '2026-12-15' },
        { title: 'Cloud Workshop', date: '2027-01-10' }
    ];

    setTimeout(() => {
        eventList.innerHTML = ''; // Clear loading message
        initialEvents.forEach(event => {
            const card = document.createElement('div');
            card.classList.add('event-card');
            card.innerHTML = `
                <h2>${event.title}</h2>
                <p>Date: ${event.date}</p>
            `;
            eventList.appendChild(card);
        });
    }, 1500); // Simulate loading time
});