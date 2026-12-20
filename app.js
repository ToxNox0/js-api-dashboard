import {fetchUsers} from './api.js';
let allUsers = [];


const input= document.querySelector('#search-input');
const city= document.querySelector('#city');
const status= document.querySelector('#status');
const users_grid= document.querySelector('#users-grid');

//1.reusable debounce utility
function debounce(fn, delay= 300){
    let timeId;
    return(...args) =>{
        clearTimeout(timeId);
    timeId= setTimeout(() =>{
        fn(...args);
    },delay);
};

}

//2.renders the user cards to the DOM
function renderUsers(list){

    if(list.length===0){
        status.textContent= "No users matched your search.  ";
        users_grid.innerHTML="";    
        return;
    }
    

    status.textContent = `Showing ${list.length} users`

    users_grid.innerHTML = list.map (user => `
        <div class="user-card">
            <h3>${user.name}</h3>
            <p>Email: ${user.email}</p>
            <p>City: ${user.address.city}</p>
            <p>Company: ${user.company.name}</p>
        </div>
    `).join('');
}

//3.filter for search and city
function applyfilters(){
    const query= input.value.trim().toLowerCase();
    const selectedCity= city.value;

    const filteredUsers = allUsers.filter(user => {
        const matchesSearch= 
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);

        const matchesCity = 
        selectedCity === '' || user.address.city === selectedCity;

        return matchesSearch && matchesCity
    });

    renderUsers(filteredUsers);
}

//4.Event listeners
const debouncedFilter = debounce(applyfilters, 300);
input.addEventListener('input', debouncedFilter);
city.addEventListener('input', applyfilters);

//5.Initial data fetch
async function init(){
    try{
        status.textContent= "Loading Users....";
        users_grid.innerHTML='';

        allUsers= await fetchUsers(); 
        renderUsers(allUsers);
    } catch(error){
        status.innerHTML=`
        <span>Failed to load the users.</span>
        <button id="retry-btn" type="button">Retry</button>`;

        const retryBtn = document.querySelector("#retry-btn");
        retryBtn.addEventListener('click', init);
        console.error(error);
    }
}

init();

