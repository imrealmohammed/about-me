$(function(){
  const projects={
    path:{title:'Study Path Explorer',description:'A UI/UX concept for helping students browse academic subjects and compare possible study paths. The idea focuses on clear information, simple navigation, and an interface that can be explored before any recommendation features are added.',tools:['UI design','UX','Wireframes','Prototyping'],learning:'This concept could be used to practice user research, interface design, and usability testing with students.'},
    recommend:{title:'Course Recommendation Assistant',description:'A proposed AI learning project that explores suggesting courses based on student interests and completed subjects. It would require suitable data, careful evaluation, and human review of recommendations.',tools:['Python','AI','Machine learning','Data'],learning:'A useful study exercise in data preparation and model evaluation, while considering bias and keeping academic advisers involved.'},
    tracker:{title:'Student Course Tracker',description:'A database concept connecting student, course, and grade records. A possible implementation could include an entity relationship diagram and queries for viewing course lists and study progress.',tools:['Databases','SQL','ERD','Data organization'],learning:'An opportunity to practice structuring data, defining relationships, and considering the privacy of academic records.'},
    helper:{title:'Arabic Course Q&A Helper',description:'A natural language processing concept for organizing common course questions and pointing students to relevant study material. A prototype could be explored using a small, prepared set of course content.',tools:['Python','NLP','AI','Arabic text'],learning:'This idea would help explore Arabic text processing, source-grounded responses, and ways to check answer quality.'}
  };

  $('.filter-btn').on('click',function(){
    const filter=$(this).data('filter');
    $('.filter-btn').removeClass('active');$(this).addClass('active');
    $('.project-item').each(function(){const show=filter==='all'||$(this).data('category')===filter;$(this).toggleClass('filtered-out',!show);});
  });

  const modal=new bootstrap.Modal(document.getElementById('projectModal'));
  $('.project-open').on('click',function(){
    const project=projects[$(this).data('project')];
    $('#modalTitle').text(project.title);$('#modalDescription').text(project.description);$('#modalLearning').text(project.learning);$('#modalTools').empty();
    project.tools.forEach(tool=>$('#modalTools').append($('<span>').text(tool)));
    modal.show();
  });

  const savedTheme=localStorage.getItem('portfolio-theme');
  if(savedTheme==='light')$('body').addClass('light-mode');
  $('#themeIcon').text($('body').hasClass('light-mode')?'☾':'☼');
  $('#themeToggle').on('click',function(){
    $('body').toggleClass('light-mode');const light=$('body').hasClass('light-mode');
    $('#themeIcon').text(light?'☾':'☼');localStorage.setItem('portfolio-theme',light?'light':'dark');
  });

  const checks={
    name:value=>value.trim().length>=2?'':'Please enter at least two characters.',
    email:value=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())?'':'Enter a valid email address.',
    subject:value=>value?'':'Please choose a subject.',
    message:value=>value.trim().length>=10?'':'Please enter a message of at least 10 characters.'
  };
  function validate(input){
    const $input=$(input),error=checks[input.name]($input.val()||''),$row=$input.closest('.form-row');
    $row.toggleClass('invalid',!!error).toggleClass('valid',!error);$row.find('.field-error').text(error);return !error;
  }
  $('#contactForm input,#contactForm textarea,#contactForm select').on('input change blur',function(){
    if($(this).closest('.form-row').hasClass('invalid')||$(this).val())validate(this);
  });
  $('#contactForm').on('submit',function(event){
    event.preventDefault();let valid=true;
    $(this).find('input,textarea,select').each(function(){if(!validate(this))valid=false;});
    if(!valid){$('#formFeedback').text('Please review the fields marked above.').addClass('error-message');return;}
    const subject=encodeURIComponent($('#subject').val());
    const body=encodeURIComponent('Name: '+$('#name').val()+'\nEmail: '+$('#email').val()+'\n\n'+$('#message').val());
    $('#formFeedback').text('Your email draft is ready. Your email app will open so you can send it.').removeClass('error-message');
    window.location.href='mailto:spoky1286@outlook.com?subject='+subject+'&body='+body;
  });
});
