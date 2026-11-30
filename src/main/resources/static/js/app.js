const API_URL = '/api/v1/theatre-bookings';
let selectedSeats = []; 
let bookedSeats = [];   

document.addEventListener('DOMContentLoaded', () => {
    fetchBookings();
    generateSeats();

    const seatModal = document.getElementById('seatModal');
    seatModal.addEventListener('show.bs.modal', async (e) => {
        if (document.getElementById('bookingId').value) return; 

        const movie = document.getElementById('movieName').value.trim();
        const date = document.getElementById('showDate').value;
        const time = document.getElementById('showTime').value;

        if (!movie || !date || !time) {
            e.preventDefault(); 
            showAlert('Please fill Movie Name, Date, and Show Time before selecting seats.', 'warning');
            return;
        }

        try {
            const params = new URLSearchParams({ movieName: movie, showDate: date, showTime: time });
            const res = await fetch(`${API_URL}/booked-seats?${params.toString()}`);
            bookedSeats = await res.json();
            generateSeats(); 
        } catch (error) {
            console.error("Error fetching booked seats", error);
        }
    });
});

function generateSeats() {
    const container = document.getElementById('seatContainer');
    container.innerHTML = '';
    
    for (let i = 1; i <= 40; i++) {
        const seat = document.createElement('button');
        seat.type = 'button';
        seat.innerText = i;
        seat.style.width = '40px';
        seat.style.height = '40px';

        if (bookedSeats.includes(i)) {
            seat.className = 'btn btn-danger btn-sm seat-btn';
            seat.disabled = true;
            seat.title = "Already Booked";
        } else {
            seat.className = 'btn btn-outline-secondary btn-sm seat-btn';
            if (selectedSeats.includes(i)) {
                seat.classList.remove('btn-outline-secondary');
                seat.classList.add('btn-success');
            }
            seat.onclick = () => toggleSeat(seat, i);
        }
        container.appendChild(seat);
    }
}

function toggleSeat(seatElement, seatNumber) {
    if (selectedSeats.includes(seatNumber)) {
        selectedSeats = selectedSeats.filter(num => num !== seatNumber);
        seatElement.classList.remove('btn-success');
        seatElement.classList.add('btn-outline-secondary');
    } else {
        if (selectedSeats.length >= 10) {
            showAlert('You can only book a maximum of 10 seats at a time.', 'warning');
            return;
        }
        selectedSeats.push(seatNumber);
        seatElement.classList.remove('btn-outline-secondary');
        seatElement.classList.add('btn-success');
    }
}

function confirmSeats() {
    selectedSeats.sort((a, b) => a - b); 
    const count = selectedSeats.length;
    document.getElementById('seatsBooked').value = count;
    document.getElementById('seatNumbers').value = selectedSeats.join(',');
    document.getElementById('seatCountDisplay').innerText = count;
}

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const seats = parseInt(document.getElementById('seatsBooked').value);
    if (seats === 0) {
        showAlert('Please click "Select Seats" and choose at least one seat.', 'danger');
        return;
    }

    const id = document.getElementById('bookingId').value;
    
    const booking = {
        customerName: document.getElementById('customerName').value.trim(),
        movieName: document.getElementById('movieName').value.trim(),
        showDate: document.getElementById('showDate').value,
        showTime: document.getElementById('showTime').value,
        seatsBooked: seats,
        seatNumbers: document.getElementById('seatNumbers').value
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    try {
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(booking)
        });

        if (!response.ok) {
            const errData = await response.json();
            const errorMsg = errData.error || Object.values(errData)[0] || 'Failed to save.';
            throw new Error(errorMsg);
        }
        
        showAlert(`Booking ${id ? 'updated' : 'added'} successfully!`, 'success');
        resetForm();
        fetchBookings();
    } catch (error) {
        showAlert(error.message, 'danger');
    }
});

async function fetchBookings() {
    const response = await fetch(API_URL);
    const bookings = await response.json();
    renderTable(bookings);
}

function renderTable(bookings) {
    const tbody = document.getElementById('bookingTableBody');
    tbody.innerHTML = '';
    let totalRevenue = 0;

    if (bookings.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">No bookings found.</td></tr>';
        document.getElementById('totalRevenue').innerText = '0.00';
        return;
    }

    bookings.forEach(b => {
        totalRevenue += b.totalAmount;
        tbody.innerHTML += `
            <tr>
                <td>${b.bookingID}</td>
                <td>${b.customerName}</td>
                <td>${b.movieName}</td>
                <td>${b.showDate}</td>
                <td>${b.showTime}</td>
                <td>${b.seatsBooked}</td>
                <td>$${b.totalAmount.toFixed(2)}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editBooking(${b.bookingID})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteBooking(${b.bookingID})">Cancel</button>
                </td>
            </tr>
        `;
    });
    document.getElementById('totalRevenue').innerText = totalRevenue.toFixed(2);
}

async function editBooking(id) {
    const response = await fetch(`${API_URL}/${id}`);
    const b = await response.json();
    
    document.getElementById('bookingId').value = b.bookingID;
    document.getElementById('customerName').value = b.customerName;
    document.getElementById('movieName').value = b.movieName;
    document.getElementById('showDate').value = b.showDate;
    document.getElementById('showTime').value = b.showTime;
    
    selectedSeats = [];
    if (b.seatNumbers) {
        selectedSeats = b.seatNumbers.split(',').map(Number);
    }
    
    document.getElementById('seatsBooked').value = b.seatsBooked;
    document.getElementById('seatNumbers').value = b.seatNumbers || '';
    document.getElementById('seatCountDisplay').innerText = b.seatsBooked;
    bookedSeats = []; 
    generateSeats(); 
    
    document.getElementById('submitBtn').innerText = 'Update Booking';
    document.getElementById('submitBtn').classList.replace('btn-success', 'btn-warning');
    document.getElementById('cancelEditBtn').classList.remove('d-none');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteBooking(id) {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        showAlert('Booking cancelled.', 'info');
        fetchBookings();
    } catch (error) {
        showAlert('Error cancelling booking.', 'danger');
    }
}

function resetForm() {
    document.getElementById('bookingForm').reset();
    document.getElementById('bookingId').value = '';
    document.getElementById('submitBtn').innerText = 'Add Booking';
    document.getElementById('submitBtn').classList.replace('btn-warning', 'btn-success');
    document.getElementById('cancelEditBtn').classList.add('d-none');
    
    selectedSeats = [];
    bookedSeats = [];
    document.getElementById('seatsBooked').value = 0;
    document.getElementById('seatNumbers').value = '';
    document.getElementById('seatCountDisplay').innerText = 0;
    generateSeats(); 
}

async function fetchReport(type) {
    const params = new URLSearchParams();
    if (type === 'date') params.append('showDate', document.getElementById('reportDate').value);
    if (type === 'movie') params.append('movieName', document.getElementById('reportMovie').value);
    if (type === 'customer') params.append('customerName', document.getElementById('reportCustomer').value);

    try {
        const response = await fetch(`${API_URL}/reports/${type}?${params.toString()}`);
        const data = await response.json();
        renderTable(data);
    } catch (error) {
        showAlert('Error fetching report', 'danger');
    }
}

function showAlert(message, type) {
    document.getElementById('alertBox').innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show mt-2" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
}