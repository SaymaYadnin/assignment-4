
let interviewList = [];
let rejectedList = [];
let currentStatus = 'all'

let total = document.getElementById('total');
let interviewCount = document.getElementById('interviewCount');
let rejectedCount = document.getElementById('rejectedCount');

const allFilterBtn = document.getElementById('all-filter-btn')
const interviewFilterBtn = document.getElementById('interview-filter-btn')
const rejectedFilterBtn = document.getElementById('rejected-filter-btn')

const allCardSection = document.getElementById('allCards')
const mainContainer = document.querySelector('main')
const filterSection = document.getElementById('filtered-section')

function calculateCount() {
    total.innerText = allCardSection.children.length;
    interviewCount.innerText = interviewList.length;
    rejectedCount.innerText = rejectedList.length;

    const availableCount = document.getElementById('available-count');
    if (availableCount) {
        availableCount.innerText = `${allCardSection.children.length} jobs`;
    }
}

calculateCount();


// delete function
function deleteCard(btnElement) {
    
    const card = btnElement.parentNode.parentNode;
    const deviceName = card.querySelector('.deviceName').innerText;

    // Remove the card from the screen
    card.remove();

    // Remove from arrays
    interviewList = interviewList.filter(item => item.deviceName !== deviceName);
    rejectedList = rejectedList.filter(item => item.deviceName !== deviceName);

    // Update the numbers at the top
    calculateCount();
}

function toggleStyle(id) {
    allFilterBtn.classList.add('bg-white', 'text-[#64748B]');
    interviewFilterBtn.classList.add('bg-white', 'text-[#64748B]');
    rejectedFilterBtn.classList.add('bg-white', 'text-[#64748B]');
    
    allFilterBtn.classList.remove('bg-[#3B82F6]', 'text-white');
    interviewFilterBtn.classList.remove('bg-[#3B82F6]', 'text-white');
    rejectedFilterBtn.classList.remove('bg-[#3B82F6]', 'text-white');

    const selected = document.getElementById(id);
    currentStatus = id

    selected.classList.remove('bg-white', 'text-[#64748B]');
    selected.classList.add('bg-[#3B82F6]', 'text-white');

    if (id == 'interview-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderInterviewing();
    }
    else if (id == 'all-filter-btn') {
        allCardSection.classList.remove('hidden');
        filterSection.classList.add('hidden');
    }
    else if (id == 'rejected-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderRejecting();
    }
}

mainContainer.addEventListener('click', function (event) {

    // --- interview button---
    if (event.target.classList.contains('interview-btn')) {
        
        const parentNode = event.target.parentNode.parentNode.parentNode;

        const deviceName = parentNode.querySelector('.deviceName').innerText;
        const position = parentNode.querySelector('.position').innerText;
        const jobDescription = parentNode.querySelector('.jobDescription').innerText;
        const notes = parentNode.querySelector('.notes').innerText;

        const cardInfo = {
            deviceName,
            position,
            jobDescription,
            state: 'Interview',
            notes
        }

        const nameExist = interviewList.find(item => item.deviceName == cardInfo.deviceName)
        if (!nameExist) interviewList.push(cardInfo);

        rejectedList = rejectedList.filter(item => item.deviceName != cardInfo.deviceName);

        // remove the physical card from Available Jobs
        parentNode.remove();

        calculateCount();
        if (currentStatus === 'rejected-filter-btn') renderRejecting();
    }

    // --- rejected button ---
    else if (event.target.classList.contains('rejected-btn')) {
        
        const parentNode = event.target.parentNode.parentNode.parentNode;

        const deviceName = parentNode.querySelector('.deviceName').innerText;
        const position = parentNode.querySelector('.position').innerText;
        const jobDescription = parentNode.querySelector('.jobDescription').innerText;
        const notes = parentNode.querySelector('.notes').innerText;

        const cardInfo = {
            deviceName, position, jobDescription,
            state: 'Rejected', notes
        }

        const nameExist = rejectedList.find(item => item.deviceName == cardInfo.deviceName)
        if (!nameExist) rejectedList.push(cardInfo);

        interviewList = interviewList.filter(item => item.deviceName != cardInfo.deviceName);

        // remove the physical card from Available Jobs
        parentNode.remove();

        calculateCount();
        if (currentStatus === 'interview-filter-btn') renderInterviewing();
    }

});


function renderInterviewing() {
    filterSection.innerHTML = '';
    for (let interview of interviewList) {
        let div = document.createElement('div');
        div.className = 'flex justify-between border-[#F1F2F4] p-6 bg-white rounded-[8px]'
        div.innerHTML = `
        <div class="space-y-5">
            <div>
                <h1 class="deviceName text-4xl font-semibold"> ${interview.deviceName} </h1>
                <p class="position text-[#64748B] mt-1"> React Native Developer </p>
            </div>
            <p class="jobDescription text-sm text-[#64748B]"> Remote • Full-time • $130,000 - $175,000 </p>
            <div>
                <p class="state bg-[#EEF4FF] border-none text-[#002C5C] px-3 py-2 rounded-[4px] w-fit text-sm font-medium ">${interview.state}</p>
                <p class="notes text-sm text-[#323B49] mt-2"> ${interview.notes} </p>
            </div>
            <div class="flex gap-2">
                <button class="interview-btn btn btn-outline btn-success px-3 py-2 rounded-[4px]">INTERVIEW</button>
                <button class="rejected-btn btn btn-outline btn-error px-3 py-2 rounded-[4px]">REJECTED</button>
            </div>
        </div>
        <div>
            <button onclick="deleteCard(this)" class="delete-btn"><img src="assets/delete.svg" alt=""></button>
        </div>`
        filterSection.appendChild(div)
    }
}

function renderRejecting() {
    filterSection.innerHTML = '';
    for (let rejected of rejectedList) {
        let div = document.createElement('div');
        div.className = 'flex justify-between border-[#F1F2F4] p-6 bg-white rounded-[8px]'
        div.innerHTML = `
        <div class="space-y-5">
            <div>
                <h1 class="deviceName text-4xl font-semibold"> ${rejected.deviceName} </h1>
                <p class="position text-[#64748B] mt-1"> React Native Developer </p>
            </div>
            <p class="jobDescription text-sm text-[#64748B]"> Remote • Full-time • $130,000 - $175,000 </p>
            <div>
                <p class="state bg-[#EEF4FF] border-none text-[#002C5C] px-3 py-2 rounded-[4px] w-fit text-sm font-medium ">${rejected.state}</p>
                <p class="notes text-sm text-[#323B49] mt-2"> ${rejected.notes} </p>
            </div>
            <div class="flex gap-2">
                <button class="interview-btn btn btn-outline btn-success px-3 py-2 rounded-[4px]">INTERVIEW</button>
                <button class="rejected-btn btn btn-outline btn-error px-3 py-2 rounded-[4px]">REJECTED</button>
            </div>
        </div>
        <div>
            <button onclick="deleteCard(this)" class="delete-btn"><img src="assets/delete.svg" alt=""></button>
        </div>`
        filterSection.appendChild(div)
    }
}