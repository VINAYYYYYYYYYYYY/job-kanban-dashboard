document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('kanbanBoard');
    const searchInput = document.getElementById('orgSearch');
    let jobData = [];

    // Fetch the data
    fetch('./data/jobs_data.json')
        .then(response => response.json())
        .then(data => {
            jobData = data;
            renderBoard(jobData);
        })
        .catch(error => {
            console.error('Error loading job data:', error);
            board.innerHTML = '<div class="loading">Error loading data. Make sure jobs_data.json is in the data folder.</div>';
        });

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = jobData.filter(org => 
            org.organization.toLowerCase().includes(term) || 
            org.jobs.some(job => job.title.toLowerCase().includes(term))
        );
        renderBoard(filtered);
    });

    function renderBoard(data) {
        board.innerHTML = '';
        
        if (data.length === 0) {
            board.innerHTML = '<div class="loading">No organizations found matching your search.</div>';
            return;
        }

        data.forEach(org => {
            const lane = document.createElement('div');
            lane.className = 'lane';

            // Contact Info
            const contact = org.contact_details;
            const websiteHtml = contact.website !== 'NOT_ENRICHED' && contact.website !== 'NOT_FOUND' 
                ? `<a href="${contact.website}" target="_blank" class="org-website">${contact.website}</a>`
                : `<span class="org-website">Website not found</span>`;

            lane.innerHTML = `
                <div class="lane-header">
                    <h2>${org.organization}</h2>
                    ${websiteHtml}
                    <div class="contact-box">
                        <div><span class="contact-label">Email:</span> ${contact.email}</div>
                        <div><span class="contact-label">Phone:</span> ${contact.phone}</div>
                        <div class="whose-contact">
                            ${contact.contact_person}
                        </div>
                    </div>
                </div>
                <div class="job-list">
                    ${org.jobs.map(job => `
                        <div class="job-card">
                            <div class="job-title">${job.title}</div>
                            <div class="job-meta">📍 ${job.location}</div>
                            <div class="job-meta">🕒 ${job.experience}</div>
                            <div class="job-salary">${job.salary}</div>
                        </div>
                    `).join('')}
                </div>
            `;
            board.appendChild(lane);
        });
    }
});
