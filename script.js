const teams = [
  {name:'Chennai Super Kings',code:'CSK',city:'CHENNAI',venue:'M. A. Chidambaram Stadium',region:'south',color:'#e9a900'},
  {name:'Mumbai Indians',code:'MI',city:'MUMBAI',venue:'Wankhede Stadium',region:'west',color:'#1769c2'},
  {name:'Royal Challengers Bengaluru',code:'RCB',city:'BENGALURU',venue:'M. Chinnaswamy Stadium',region:'south',color:'#df2432'},
  {name:'Kolkata Knight Riders',code:'KKR',city:'KOLKATA',venue:'Eden Gardens',region:'east',color:'#6337a6'},
  {name:'Sunrisers Hyderabad',code:'SRH',city:'HYDERABAD',venue:'Rajiv Gandhi Stadium',region:'south',color:'#ef6d24'},
  {name:'Delhi Capitals',code:'DC',city:'DELHI',venue:'Arun Jaitley Stadium',region:'north',color:'#2776c5'},
  {name:'Rajasthan Royals',code:'RR',city:'JAIPUR',venue:'Sawai Mansingh Stadium',region:'north',color:'#e33f91'},
  {name:'Punjab Kings',code:'PBKS',city:'MOHALI',venue:'New PCA Stadium',region:'north',color:'#d7323c'},
  {name:'Gujarat Titans',code:'GT',city:'AHMEDABAD',venue:'Narendra Modi Stadium',region:'west',color:'#1a385a'},
  {name:'Lucknow Super Giants',code:'LSG',city:'LUCKNOW',venue:'Ekana Cricket Stadium',region:'north',color:'#24a4ad'}
];

const grid = document.querySelector('#team-grid');
function renderTeams(filter = 'all') {
  const filtered = filter === 'all' ? teams : teams.filter(team => team.region === filter);
  grid.innerHTML = filtered.map((team, index) => `
    <article class="team-card" style="--team:${team.color};animation-delay:${index * 35}ms">
      <div class="team-top"><span class="team-code">${team.code}</span><span class="team-city">${team.city}</span></div>
      <div><div class="team-name">${team.name}</div><div class="team-venue">${team.venue}</div></div>
      <span class="team-rank">${String(teams.indexOf(team) + 1).padStart(2, '0')}</span>
    </article>`).join('');
}
renderTeams();

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  renderTeams(button.dataset.filter);
}));

const matches = [
  {date:'22 MAR · 7:30 PM', home:'RCB', away:'CSK', venue:'M. Chinnaswamy Stadium, Bengaluru', time:'7:30 PM IST'},
  {date:'23 MAR · 3:30 PM', home:'SRH', away:'RR', venue:'Rajiv Gandhi Stadium, Hyderabad', time:'3:30 PM IST'},
  {date:'23 MAR · 7:30 PM', home:'MI', away:'DC', venue:'Wankhede Stadium, Mumbai', time:'7:30 PM IST'}
];
const teamByCode = Object.fromEntries(teams.map(team => [team.code, team]));
document.querySelector('#fixture-list').innerHTML = matches.map(match => {
  const home = teamByCode[match.home], away = teamByCode[match.away];
  return `<article class="fixture"><div class="fixture-date">${match.date}</div><div><div class="fixture-pair"><span class="mini-team"><b style="--team:${home.color}">${home.code}</b>${home.name}</span><span class="vs">VS</span><span class="mini-team"><b style="--team:${away.color}">${away.code}</b>${away.name}</span></div><div class="fixture-venue">${match.venue}</div></div><div class="fixture-time">${match.time}</div></article>`;
}).join('');

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
