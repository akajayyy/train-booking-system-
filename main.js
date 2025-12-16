// Form submit event
document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Page reload rokna

    // Form values lene
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value;
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const date = document.getElementById('date').value;
    const travelClass = document.getElementById('class').value;
    const train = document.getElementById('train').value.trim();

    // Basic validation: From aur To same na hon
    if (from === to) {
        alert("From Station and To Station cannot be same.");
        return;
    }

    // Random ticket number generate
    const ticketNumber = "TKT-" + Math.random().toString(36).substr(2, 6).toUpperCase();

    // Random PNR number (10 digits)
    const pnr = Math.floor(1000000000 + Math.random() * 9000000000);

    // Simple fare calculation (dummy logic)
    let baseFare = 200; // minimum
    switch (travelClass) {
        case "First AC":
            baseFare = 1500;
            break;
        case "Second AC":
            baseFare = 1200;
            break;
        case "Third AC":
            baseFare = 900;
            break;
        case "Sleeper":
            baseFare = 600;
            break;
        case "Second Sitting":
            baseFare = 400;
            break;
        case "General":
            baseFare = 250;
            break;
    }

    // Age discount example
    let discount = 0;
    if (age >= 60) {
        discount = 0.3 * baseFare; // 30% off for senior citizen
    }

    const finalFare = baseFare - discount;

    // Ticket show karna
    const ticket = document.getElementById('ticket');
    const ticketDetails = document.getElementById('ticketDetails');

    ticketDetails.innerHTML = `
        <p><strong>Ticket No:</strong> ${ticketNumber}</p>
        <p><strong>PNR No:</strong> ${pnr}</p>
        <p><strong>Train:</strong> ${train}</p>
        <p><strong>Passenger:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>From:</strong> ${from}</p>
        <p><strong>To:</strong> ${to}</p>
        <p><strong>Travel Date:</strong> ${date}</p>
        <p><strong>Class:</strong> ${travelClass}</p>
        <p><strong>Base Fare:</strong> ₹${baseFare}</p>
        <p><strong>Discount:</strong> ₹${discount.toFixed(0)}</p>
        <p style="color: green;"><strong>Total Fare:</strong> ₹${finalFare.toFixed(0)}</p>
        <p style="color: green;"><strong>Status:</strong> Confirmed</p>
    `;

    ticket.style.display = 'block';

    // Form ko clear karna
    this.reset();
});

// PDF download function
function downloadTicket() {
    const ticket = document.getElementById('ticket');

    const options = {
        margin: 0.5,
        filename: 'train-ticket.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 3 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(options).from(ticket).save();
}
