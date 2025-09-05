// document.addEventListener('DOMContentLoaded', () => {
//     // Authentication Check
//     const token = localStorage.getItem('token');
//     if (!token) {
//         window.location.href = 'login.html';
//         return;
//     }

//     // Toggle sidebar dropdowns
//     const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
//     dropdownToggles.forEach(toggle => {
//         toggle.addEventListener('click', (e) => {
//             e.preventDefault();
//             const dropdownId = e.target.dataset.content;
//             const dropdownMenu = document.getElementById(dropdownId);
//             dropdownMenu.classList.toggle('show');
//         });
//     });

//     // Handle content switching
//     const navLinks = document.querySelectorAll('.nav-link');
//     const contentAreas = document.querySelectorAll('.content');

//     navLinks.forEach(link => {
//         link.addEventListener('click', (e) => {
//             e.preventDefault();
//             const targetContentId = e.target.dataset.content;
            
//             // Hide all content areas
//             contentAreas.forEach(content => {
//                 content.classList.add('hidden');
//             });

//             // Show the target content area
//             const targetContent = document.getElementById(targetContentId);
//             if (targetContent) {
//                 targetContent.classList.remove('hidden');
//             }
//         });
//     });

//     // Set today's date in the form
//     const todaysDateInput = document.getElementById('todaysDate');
//     const today = new Date();
//     const formattedDate = today.getDate().toString().padStart(2, '0') + '/' + (today.getMonth() + 1).toString().padStart(2, '0') + '/' + today.getFullYear();
//     todaysDateInput.value = formattedDate;

//     // Function to get and increment prescription number
//     const getPrescriptionNumber = () => {
//         let number = localStorage.getItem('prescription_number');
//         if (!number) {
//             number = 0;
//         }
//         number++;
//         localStorage.setItem('prescription_number', number);
//         return number.toString().padStart(2, '0');
//     };

//     // Handle form submission and generate prescription
//     const registerPatientForm = document.getElementById('register-patient-form');
//     const prescriptionPreview = document.getElementById('prescription-preview');
//     const printButton = document.getElementById('printButton');

//     registerPatientForm.addEventListener('submit', (e) => {
//         e.preventDefault();
        
//         const patientName = document.getElementById('patientName').value;
//         const age = document.getElementById('age').value; 
//         const studentId = document.getElementById('studentId').value;
//         const department = document.getElementById('department').value;
//         const session = document.getElementById('session').value;
//         const todaysDate = document.getElementById('todaysDate').value;
        
//         // Update Prescription HTML with inputted values
//         const updatedPrescriptionHTML = `
//             <div class="prescription-header">
//                 <div class="left-info">
//                     <h1>"Bethar Daan"</h1>
//                     <p>Medical Center</p>
//                     <p><b>Jatiya Kabi Kazi Nazrul Islam University</b></p>
//                     <p>Trishal, Mymensingh.</p>
//                 </div>
//                 <div class="logo-container">
//                     <img src="jkkniu_logo.png" alt="JKKNIU Logo">
//                 </div>
//                 <div class="right-info">
//                     <h1>"ব্যথার দান"</h1>
//                     <p>চিকিৎসা কেন্দ্র</p>
//                     <p><b>জাতীয় কবি কাজী নজরুল ইসলাম বিশ্ববিদ্যালয়</b></p>
//                     <p>ত্রিশাল, ময়মনসিংহ।</p>
//                 </div>
//             </div>
//             <div class="prescription-info">
//                 <span><b>Name:</b> ${patientName}</span>
//                 <span><b>Age:</b> ${age}</span>
//                 <span><b>Roll:</b> ${studentId}</span>
//                 <span><b>Session:</b> ${session}</span> <span><b>Dept:</b> ${department}</span> <span><b>Date:</b> ${todaysDate}</span>
//             </div>
//             <div class="prescription-body">
//                 <p style="font-size: 1.5rem;">Rx.</p>
//                 <br>
//                 <br>
//             </div>
//             <div class="prescription-footer">
//                 <hr style="border: 1px solid #000; width: 100%;">
//                 <p style="margin-top: 5px;">... দিন-সপ্তাহ-মাস পর ব্যবস্থাপত্র সাথে নিয়ে আসবেন।</p>
//                 <div class="footer-link-group">
//                     <span>Web: www.jkkniu.edu.bd</span>
//                     <span>E-mail: ins.jkkniu@gmail.com</span>
//                 </div>
//             </div>
//         `;
        
//         prescriptionPreview.innerHTML = updatedPrescriptionHTML;
//         printButton.classList.remove('hidden');
//     });

//     // Handle print button click
//     printButton.addEventListener('click', () => {
//         const prescriptionNo = getPrescriptionNumber();
//         const todaysDate = document.getElementById('todaysDate').value.replace(/\//g, '-');
        
//         // Create the custom filename
//         const filename = `Bd/JKKNIU/Ref_No/P-${prescriptionNo}.pdf`;
        
//         // Set the document title for the print dialog
//         document.title = filename;

//         window.print();
        
//         // Restore the original title after printing
//         setTimeout(() => {
//             document.title = "Dashboard | HMS";
//         }, 1000);
//     });

//     // Logout functionality
//     const logoutButton = document.getElementById('logout-button');
//     logoutButton.addEventListener('click', () => {
//         localStorage.removeItem('token');
//         localStorage.removeItem('prescription_number');
//         window.location.href = 'login.html';
//     });
// });

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. INITIAL SETUP ---
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html'; // Assuming your login page is index.html
        return;
    }

    // --- 2. ELEMENT SELECTIONS ---
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const contentAreas = document.querySelectorAll('.content');
    const todaysDateInput = document.getElementById('todaysDate');
    const registerPatientForm = document.getElementById('register-patient-form');
    const prescriptionPreview = document.getElementById('prescription-preview');
    const printButton = document.getElementById('printButton');
    const patientsTableBody = document.querySelector('#patients-table tbody');
    const patientSearchInput = document.getElementById('patient-search-input');
    const logoutButton = document.getElementById('logout-button');

    // --- 3. HELPER FUNCTIONS ---
    const setTodaysDate = () => {
        const today = new Date();
        const formattedDate = today.getDate().toString().padStart(2, '0') + '/' + (today.getMonth() + 1).toString().padStart(2, '0') + '/' + today.getFullYear();
        todaysDateInput.value = formattedDate;
    };
    setTodaysDate();

    const generatePrescriptionHtml = (data) => {
        const logoUrl = 'jkkniu_logo.png';
        const formattedDate = new Date(data.date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        // Fetch or generate a prescription number
        let prescriptionNumber = parseInt(localStorage.getItem('prescription_number') || '0');
        prescriptionNumber += 1;
        localStorage.setItem('prescription_number', prescriptionNumber);

        return `
            <div class="prescription-header">
                <div class="left-info">
                    <h1>"Bethar Daan"</h1>
                    <p>Medical Center</p>
                    <p><b>Jatiya Kabi Kazi Nazrul Islam University</b></p>
                    <p>Trishal, Mymensingh.</p>
                </div>
                <div class="logo-container">
                    <img src="${logoUrl}" alt="JKKNIU Logo">
                </div>
                <div class="right-info">
                    <h1>"ব্যথার দান"</h1>
                    <p>চিকিৎসা কেন্দ্র</p>
                    <p><b>জাতীয় কবি কাজী নজরুল ইসলাম বিশ্ববিদ্যালয়</b></p>
                    <p>ত্রিশাল, ময়মনসিংহ।</p>
                </div>
            </div>
            <div class="prescription-info">
                <span><b>Name:</b> ${data.patientName}</span>
                <span><b>Roll:</b> ${data.studentId}</span>
                <span><b>Age:</b> ${data.age}</span>
                <span><b>Dept:</b> ${data.department}</span>
                <span><b>Session:</b> ${data.session}</span>
                <span><b>Date:</b> ${formattedDate}</span>
                <span><b>Prescription No:</b> P-${prescriptionNumber}</span>
            </div>
            <div class="prescription-body">
                <p style="font-size: 1.5rem;">Rx.</p>
                <br>
                <br>
                </div>
            <div class="prescription-footer">
                <hr style="border: 1px solid #000; width: 100%;">
                <p style="margin-top: 5px;">... দিন-সপ্তাহ-মাস পর ব্যবস্থাপত্র সাথে নিয়ে আসবেন।</p>
                <div class="footer-link-group">
                    <span>Web: www.jkkniu.edu.bd</span>
                    <span>E-mail: ins.jkkniu@gmail.com</span>
                </div>
            </div>
        `;
    };

    // --- 4. EVENT LISTENERS ---
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const dropdownId = e.target.dataset.content;
            const dropdownMenu = document.getElementById(dropdownId);
            dropdownMenu.classList.toggle('show');
        });
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetContentId = e.target.dataset.content;
            
            contentAreas.forEach(content => {
                content.classList.add('hidden');
            });

            const targetContent = document.getElementById(targetContentId);
            if (targetContent) {
                targetContent.classList.remove('hidden');
            }

            if (targetContentId === 'view-patients-content') {
                fetchPatients();
            }
        });
    });

    registerPatientForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const patientData = {
            patientName: document.getElementById('patientName').value,
            age: document.getElementById('age').value, 
            studentId: document.getElementById('studentId').value,
            department: document.getElementById('department').value,
            session: document.getElementById('session').value,
            date: new Date()
        };

        try {
            const response = await fetch('/api/patients/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(patientData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Network response was not ok');
            }

            const result = await response.json();
            console.log('Patient registered:', result);

            prescriptionPreview.innerHTML = generatePrescriptionHtml(patientData);
            printButton.classList.remove('hidden');
            alert('Patient registered and prescription generated successfully!');

        } catch (error) {
            console.error('Error during patient registration:', error);
            alert('Error: Patient registration failed. Please check the browser console for details.');
        }
    });

    async function fetchPatients(searchQuery = '') {
        try {
            const url = searchQuery ? `/api/patients?query=${searchQuery}` : '/api/patients';
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('Failed to fetch patient data.');
            }
            const patients = await response.json();
            
            patientsTableBody.innerHTML = '';
            
            if (patients.length === 0) {
                const row = patientsTableBody.insertRow();
                const cell = row.insertCell(0);
                cell.colSpan = 5;
                cell.textContent = 'No patients found.';
                cell.style.textAlign = 'center';
                return;
            }

            patients.forEach(patient => {
                const row = patientsTableBody.insertRow();
                row.insertCell(0).textContent = patient.patientName;
                row.insertCell(1).textContent = patient.studentId;
                row.insertCell(2).textContent = patient.department;
                row.insertCell(3).textContent = patient.session;
                row.insertCell(4).textContent = new Date(patient.date).toLocaleDateString('en-GB');
            });
        } catch (error) {
            console.error('Error fetching patients:', error);
            alert('Failed to load patient data. Please try again.');
        }
    }

    patientSearchInput.addEventListener('keyup', (e) => {
        fetchPatients(e.target.value);
    });

    printButton.addEventListener('click', () => {
        const originalTitle = document.title;
        const prescriptionNo = localStorage.getItem('prescription_number');
        const filename = `Bd_JKKNIU_Ref_No_P-${prescriptionNo}.pdf`;
        
        document.title = filename;
        window.print();
        
        setTimeout(() => {
            document.title = originalTitle;
        }, 1000);
    });

    logoutButton.addEventListener('click', () => {
        localStorage.removeItem('token');
        localStorage.removeItem('prescription_number');
        window.location.href = 'index.html';
    });
});