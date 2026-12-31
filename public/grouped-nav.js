const groupedNav = document.querySelector('.grouped-nav');
const groups = [...groupedNav.querySelectorAll('details')];
function closeGroups(except){
  for(const group of groups) if(group !== except) group.open = false;
}
for(const group of groups){
  group.addEventListener('toggle',()=>{if(group.open) closeGroups(group);});
}
document.addEventListener('click',event=>{
  if(!groupedNav.contains(event.target) || event.target.closest('.grouped-nav a')) closeGroups();
});
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape') return;
  const open=groups.find(group=>group.open);
  if(open){
    closeGroups();
    open.querySelector('summary').focus();
  }
});
document.querySelector('#open-about').addEventListener('click',()=>{
  const trigger=groups.at(-1).querySelector('summary');
  closeGroups();
  trigger.focus();
  document.querySelector('#brand-about').showModal();
});
