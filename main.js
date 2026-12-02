(function(){
  var btn=document.querySelector('.menubtn');
  var menu=document.getElementById('navmenu');
  if(btn&&menu){
    btn.addEventListener('click',function(){
      var open=menu.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      btn.setAttribute('aria-label',open?'Close menu':'Open menu');
      document.documentElement.style.overflow=open?'hidden':'';
    });
    window.addEventListener('resize',function(){
      if(window.innerWidth>900){menu.classList.remove('open');btn.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';}
    });
  }
  var fab=document.querySelector('.callfab');
  var foot=document.querySelector('.sitefoot');
  if(fab&&foot&&'IntersectionObserver' in window){
    new IntersectionObserver(function(e){fab.classList.toggle('hide',e[0].isIntersecting);},{threshold:0.05}).observe(foot);
  }
})();
