
//this below line is for only once form submitted in daily kg entry(quick)
$('form.submit-once').submit(function(e){
    if( $(this).hasClass('form-submitted') ){
        e.preventDefault();
        return;
    }
    $(this).addClass('form-submitted');
});

/*$(document).ready(function(){*/
	$.ajax({
beforeSend: function () { 
         $('#loader').removeClass('hidden')
     }
});
/* }); */

$("#scrolltobtn").click(function() {
	  $("html, body").animate({ scrollTop: 0 }, "slow");
	  return false;
	});

$("#topofthetable").click(function() {
	 // $("html,body,table,tbody").animate({ scrollTop: 0 }, "slow");
	  $('tbody#tobodyid').animate({ scrollTop: 0 }, "slow");
	  return false;
	});

// number only allowed delete and space bar
function alphaOnly(event) {
	  var key = event.keyCode;
	  return ((key >= 65 && key <= 90) || key == 8);
	};
	
	
/* $(document).ready(function(){ */
	$.ajax({
complete: function () { 
         $('#loader').addClass('hidden')
     } 
});
/* }); */
var res={
		loader: $('<div />',{ class:'loadingimage' }),
		container:$('.loadingimage')
}


/* $(document).ready(function(){ */
   setInterval('updateClock()', 1000);
/*
 * });
 */
function updateClock (){
 	var currentTime = new Date ( );
  	var currentHours = currentTime.getHours ( );
  	var currentMinutes = currentTime.getMinutes ( );
  	var currentSeconds = currentTime.getSeconds ( );

  	// Pad the minutes and seconds with leading zeros, if required
  	currentMinutes = ( currentMinutes < 10 ? "0" : "" ) + currentMinutes;
  	currentSeconds = ( currentSeconds < 10 ? "0" : "" ) + currentSeconds;

  	// Choose either "AM" or "PM" as appropriate
  	var timeOfDay = ( currentHours < 12 ) ? "AM" : "PM";

  	// Convert the hours component to 12-hour format if needed
  	currentHours = ( currentHours > 12 ) ? currentHours - 12 : currentHours;

  	// Convert an hours component of "0" to "12"
  	currentHours = ( currentHours == 0 ) ? 12 : currentHours;

  	// Compose the string for display
  	var currentTimeString = currentHours + ":" + currentMinutes + ":" + currentSeconds + " " + timeOfDay;
  	
  	
   	$("#clock").html(currentTimeString);	  	
 }

/*
 * bootstrap style
 * 
 * https://bootsnipp.com/snippets/7KyQ8
 */

// Calendar Event page edited
/* $(document).ready(function(){ */
	  $("#caleventpage").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "calendareventpage.jsp", async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
/* }); */
	  function blinkme(selector)
	  {
	 	 $(selector).fadeOut('slow',function(){
	 		 $(this).fadeIn('slow',function(){
	 			 blinkme(this);
	 			 
	 		 })
	 		 
	 	 })
	  }
	   blinkme('.blinkme');
	   
$(document).ready(function(){
	  $("#calbutton").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({
	type:"GET",
	url: "calendar.jsp", 
	async: false, 
	success: function(result){
$(".calendarvaluepresent").html(result);
}});
});
});

/*
 * //calendar event page display $(document).ready(function(){ $.ajax({
 * type:"GET", url: "calendar.jsp", async: false, success: function(result){
 * 
 * $('#calendarvaluepresent').html(result); } }); });
 */
// add calendar event
function addcalendarevent()
{
	let type=$('#type').val();
	let datevalue=$('#datevalue').val();
	let reason=$('#reason').val(); // new
	
	  if(type === 'null' || type === '' || type === null)
		{
		alert("Check these values");
		$('#type').addClass('green-border');
		return false;
		}
	   else if(datevalue === 'null' || datevalue === '' || datevalue === null)
		   {
		   $('#type').removeClass('green-border');
		   alert("Check these values");
		   $('#datevalue').addClass('green-border');
			
			return false;
		   }
	   else if(reason === 'null' || reason === '' || reason === null)
		   {
		   $('#type').removeClass('green-border');
		   $('#datevalue').removeClass('green-border');
		   		   
		   alert("Check these values");
			$('#reason').addClass('green-border');
			
			return false;
		   }
	  
	   else
		   {
		  
		   $('#type').removeClass('green-border');
		   $('#datevalue').removeClass('green-border');
		   $('#reason').removeClass('green-border');
			   
		   $.ajax({
			    type:"POST",
			     url:"AddCalendarEvents",
			     async: false,
			     data: "type="+type+"&datevalue="+datevalue+"&reason="+reason,
			     success: function(data){
			      $('.content-wrapper').html(data);
			}
			
			 });
		   }
	}

// update modal show calendarevent
$(document).ready(function(){
		$('.editcalevent').click(function(){
		
		 var uceid=$(this).attr('id'); 
	$.ajax({
	url:"calendareventpage.jsp",
	type:"post",
	data:"uceid="+uceid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

function updatecalendarevent()
{
	let eventname=$('#utitle').val();
	let ceid=$('#uceid').val();
	let estartdate=$('#ustartdate').val();
	let eenddate=$('#uenddate').val(); // new
	let description=$('#udescription').val();
	let selectstatus=$('#uselectstatus').val();
	
	   if(eventname === 'null' || eventname === '' || eventname === null)
		{
		alert("Check these values");
		$('#utitle').addClass('green-border');
		return false;
		}
	   else if(estartdate === 'null' || estartdate === '' || estartdate === null)
		   {
		   $('#utitle').removeClass('green-border');
		   alert("Check these values");
		   $('#ustartdate').addClass('green-border');
			
			return false;
		   }
	   else if(eenddate === 'null' || eenddate === '' || eenddate === null)
		   {
		   $('#utitle').removeClass('green-border');
		   $('#ustartdate').removeClass('green-border');
		   
		   
		   alert("Check these values");
			$('#uenddate').addClass('green-border');
			
			return false;
		   }
	   else if(description === 'null' || description === '' || description === null)
	   {
		   $('#utitle').removeClass('green-border');
		   $('#ustartdate').removeClass('green-border');
		   $('#uenddate').removeClass('green-border');
		  
	    alert("Check these values");
		$('#udescription').addClass('green-border');
		$("#udescription").fadeIn("slow");
		return false;
	   }
	   else if(selectstatus === 'null' || selectstatus === '' || selectstatus === null)
		   {
		   $('#utitle').removeClass('green-border');
		   $('#ustartdate').removeClass('green-border');
		   $('#uenddate').removeClass('green-border');
		   $('#udescription').removeClass('green-border');
		   
		    alert("Check these values");
			$('#uselectstatus').addClass('green-border');
			$("#uselectstatus").fadeIn("slow");
			return false;
		   }

	   else
		   {
		  
		   $('#utitle').removeClass('green-border');
		   $('#ustartdate').removeClass('green-border');
		   $('#uenddate').removeClass('green-border');
		   $('#udescription').removeClass('green-border');
		   $('#uselectstatus').removeClass('green-border');
		   
		   $.ajax({
			    type:"POST",
			     url:"UpdateCalendarEventDetails",
			     async: false,
			     data: "uceid="+ceid+"&utitle="+eventname+"&ustartdate="+estartdate+"&uenddate="+eenddate+"&udescription="+description+"&ustatus="+selectstatus,
			     success: function(data){
			      $('.content-wrapper').html(data);
			}
			
			 });
		   }
	}

// single Calendar Event delete
function deletecalevent(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteCalendarEvent",
    		type:"post",
    		data:"values="+value,
    		async: false,
    		success:function(data){
    		$(".content-wrapper").html(data);
    		}
    		
    		});
    }
    return false;
}

// multiple delete Calendar event
$(document).ready(function() {
	let datastring;
    $(".mulcaleventdel").click(function(){
       let test = new Array();
        $("input[name='calevecheck']:checked").each(function() {
            test.push($(this).val());
        });

        if(test=="")
        	{
        	alert("select proper checkboxes");
        	return false;
        	}
        else
        	{
 $.ajax({
    type:"POST",
     url:"DeleteCalendarEvent",
     async: false,
     data: "values="+test,
     success: function(data){
      $('.content-wrapper').html(data);
}
 });
 }
    });
});


/* common search button */
$(document).ready(function(){
	  $("#inputvalue").on("keyup", function() {
	    var value = $(this).val().toLowerCase();
	    $("#tbodyid tr").filter(function() {
	      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
	    });
	  });
	});



// Check all Checkboxes
$("#checkall").click(function(){
    $('input:checkbox').not(this).prop('checked', this.checked);
});

// department status colour change
$("td span:contains('inactive')").each(function () {
    $(this).html($(this).html().replace("inactive", "<span class='badge bg-danger badge-pill'>not in use</span>"));
	});

/*works here
 * 
 * $(function() {
    var search = 'HELLO'.toLowerCase();
    $("td").filter(function() {
        return $(this).text().toLowerCase() == search;
    }).css('color','red');
});*/

$("td span:contains('active')").each(function () {
    $(this).html($(this).html().replace("active", "<span class='badge bg-success badge-pill'>active</span>"));
	});

$("td span:contains('present')").each(function () {
    $(this).html($(this).html().replace("present", "<span class='badge bg-success badge-pill'>present</span>"));
	});





$("td span:contains('absent')").each(function () {
    $(this).html($(this).html().replace("absent", "<span class='badge bg-danger badge-pill'>absent</span>"));
	});

/*$("td span:contains('ot')").each(function () {
    $(this).html($(this).html().replace("ot", "<span class='badge badge-warning badge-pill'>ot</span>"));
	});*/

/*
 * $("td span:not(:contains('hold'))").each(function () {
 * $(this).html($(this).html().replace("hold", "<span class='badge badge-danger
 * badge-pill'>hold</span>")); });
 */

$("td span:contains('current')").each(function () {
    $(this).html($(this).html().replace("current", "<span class='badge badge-success badge-pill'>current</span>"));
	});

$("td span:contains('hold')").each(function () {
    $(this).html($(this).html().replace("hold", "<span class='badge badge-danger badge-pill'>hold</span>"));
	});

$("td span:contains('released')").each(function () {
    $(this).html($(this).html().replace("released", "<span class='badge badge-warning badge-pill'>released</span>"));
	});

$("td span:contains('previous')").each(function () {
    $(this).html($(this).html().replace("previous", "<span class='badge badge-info badge-pill'>previous</span>"));
	});

$("td span:contains('applied')").each(function () {
    $(this).html($(this).html().replace("applied", "<span class='badge badge-info badge-pill'>applied</span>"));
	});

$("td span:contains('rejected')").each(function () {
    $(this).html($(this).html().replace("rejected", "<span class='badge badge-danger badge-pill'>rejected</span>"));
	});

$("td span:contains('approved')").each(function () {
    $(this).html($(this).html().replace("approved", "<span class='badge badge-success badge-pill'>approved</span>"));
	});

$("td span:contains('break')").each(function () {
    $(this).html($(this).html().replace("break", "<span class='badge badge-info badge-pill'>break</span>"));
	});



/*
 * $("td span:not(:contains('PENDING'))").each(function () {
 * $(this).html($(this).html().replace("COMPLETE", "<span class='badge
 * badge-success badge-pill'>COMPLETE</span>")); });
 */

$("td span:contains('COMPLETE')").each(function () {
    $(this).html($(this).html().replace("COMPLETE", "<span class='badge badge-success badge-pill'>COMPLETE</span>"));
	});
$(function() {
    $("span:contains('**')").css('color','red');
});
$("td span:contains('UNPAID')").each(function () {
    $(this).html($(this).html().replace("UNPAID", "<span class='badge badge-danger badge-pill'>UNPAID</span>"));
	});

$("td span:contains('PENDING')").each(function () {
    $(this).html($(this).html().replace("PENDING", "<span class='badge badge-warning badge-pill'>PENDING</span>"));
	});

// for alert box for departments page
$(document).ready(function() {
	  // $("#success-alert").hide();
	  // $("#myWish").click(function showAlert() {
	    $("#success-alert").fadeTo(2000, 500).slideUp(500, function() {
	      $("#success-alert").slideUp(7000);
	   // });
	  });
	});

$(document).ready(function() {
	  // $("#success-alert").hide();
	  // $("#myWish").click(function showAlert() {
	    $("#warning-alert").fadeTo(2000, 500).slideUp(500, function() {
	      $("#warning-alert").slideUp(7000);
	   // });
	  });
	});

$(document).ready(function() {
	  // $("#success-alert").hide();
	  // $("#myWish").click(function showAlert() {
	    $("#info-alert").fadeTo(2000, 500).slideUp(500, function() {
	      $("#info-alert").slideUp(7000);
	   // });
	  });
	});

$(document).ready(function() {
	  // $("#success-alert").hide();
	  // $("#myWish").click(function showAlert() {
	    $("#danger-alert").fadeTo(2000, 500).slideUp(500, function() {
	      $("#danger-alert").slideUp(7000);
	   // });
	  });
	});


// department page
/* $(document).ready(function(){ */
	  $("#academicyear").unbind("click").click(function(e){
	  e.preventDefault();
	  e.stopPropagation();
$.ajax({url: "academicyear.jsp", async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
	  
/*
 * });
 */
	  
$(document).ready(function(){
	var table=$('#dataTable').DataTable();
	
	});
$('#dataTable').DataTable({
	 paging: false,
   /*
	 * ordering: true, info: true,
	 */
   
})
$('#stunamevalues').DataTable({
	 paging: false,
     ordering: true,
     info: true,
    
})
$('#secsparevalues').DataTable({
	 paging: false,
     ordering: true,
     info: true,
    
})

// add department
function academicyear()
{
var isFormValid = true;
$(document).ready(function() {
	
$(".modal-body input,textarea").each(function(){
    if (($(this).val()).length == 0){
        $(this).addClass("highlight");
        isFormValid = false;
        $(this).focus();
    }
    else{
        $(this).removeClass("highlight");
        }
    });
if (!isFormValid) { 
    alert("Please fill in all the required fields (indicated by **)");
}
else{
	var acayear = $("#acayear").val();
	  var description=$("#description").val();
	   //var sta=$("#selectstatus").val();
	   
	var dataString="academicyear="+acayear+"&description="+description;
	
	$.ajax({
       type:"POST",
        url:"AddAcademicYear",
        async: false,
        data: dataString,
        
        success: function(data){
   
        $('.content-wrapper').html(data);
   }
 });

}
});
 /* return isFormValid; */
return true;
 } 


// department update
$(document).ready(function(){
	
	$(".updateacayear").click(function(){
			  
	/* $("#updatedept-modal").modal("show") */
		 var depid=$(this).attr('id'); 
	$.ajax({
	url:"academicyear.jsp",
	type:"post",
	data:"upacaid="+depid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// academic year update details
//TODO here
function updatedepart()
{
	let acaid=$("#udepid").val(); 
	let abbre1 = $("#uabbre").val();
	let sta1=$("#uselectstatus").val();
	let description1=$("#udescription").val();
	

	
		if(abbre1 === 'null' || abbre1 === '' || abbre1 === null || abbre1===0)
	{
	$('#uabbre').addClass('green-border');
	  alert("Enter proper academic year");
}
		
		else if(description1 === 'null' || description1 === '' || description1 === null || description1===0)
		{
		$('#uabbre').removeClass('green-border');
		$('#uselectstatus').removeClass('green-border');
		$('#udescription').addClass('green-border');
		  alert("Enter valid description");
	}
		
		else if(sta1 === 'null' || sta1 === '' || sta1 === null || sta1===0)
		{
		$('#uabbre').removeClass('green-border');
		$('#udescription').removeClass('green-border');
		$('#uselectstatus').addClass('green-border');
		
		  alert("Select Proper Status");
	}
			
		else if(acaid === 'null' || acaid === '' || acaid === null)
		{
			$('#uabbre').removeClass('green-border');
			$('#uselectstatus').removeClass('green-border');
			$('#udescription').removeClass('green-border');
		  alert("Refresh the page and try again");
	}
		else{
			
			  dataString1="gacadid="+acaid+"&abbrevation="+abbre1+"&description="+description1+"&depstatus="+sta1;
			  $.ajax({
		       type:"POST",
		        url:"UpdateAcademicYear",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#updateyearbtn").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}


// single deparatment delete
function deleteitem(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteAcademicYear",
    		type:"post",
    		data:"values="+value,
    		async: false,
    		success:function(data){
    		$(".content-wrapper").html(data);
    		}
    		
    		});
    }
    return false;
}

//Open Village page
$(document).ready(function(){
	  $("#villageortown").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "villagename.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addvillageortown()
{
	
	let villagename=$('#villagenamevalue').val();
	let description=$('#description').val();
	if(villagename==='null' || villagename===''||villagename===null || villagename===0)
	  {
	  alert("Enter proper village name and town name");
	  $('#villagenamevalue').addClass('green-border');
		$("#villagenamevalue").fadeIn("slow");
		return false;
	  }
	else if(description==='null' || description===''||description===null)
		{
		 alert("Enter proper description");
		  $('#villagenamevalue').removeClass('green-border');
		  $('#description').addClass('green-border');
			$("#description").fadeIn("slow");
			return false;
		}
	
	else
		{
		$('#villagenamevalue').removeClass('green-border');
		  $('#description').removeClass('green-border');
		   var dataString="villagename="+villagename+"&description="+description;
		  $.ajax({
	     type:"POST",
	      url:"AddVillageName",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}

//VILLAGE UPDATE
$(document).ready(function(){
	
	$(".updatevillagetown").click(function(){
			  
	/* $("#updatedept-modal").modal("show") */
		 var villageid=$(this).attr('id'); 
	$.ajax({
	url:"villagename.jsp",
	type:"post",
	data:"villid="+villageid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});


function updatevillagename()
{
	let villid=$("#uvillid").val(); 
	let villagename = $("#uvillagename").val();
	let sta1=$("#uselectstatus").val();
	let description1=$("#udescription").val();
	

	
		if(villagename === 'null' || villagename === '' || villagename === null || villagename===0)
			{
			$('#uvillagename').addClass('green-border');
			alert("Enter proper village name");
			}
		
		else if(description1 === 'null' || description1 === '' || description1 === null || description1===0)
		{
		$('#uvillagename').removeClass('green-border');
		$('#uselectstatus').removeClass('green-border');
		$('#udescription').addClass('green-border');
		  alert("Enter valid description");
	}
		
		else if(sta1 === 'null' || sta1 === '' || sta1 === null || sta1===0)
		{
		$('#uvillagename').removeClass('green-border');
		$('#udescription').removeClass('green-border');
		$('#uselectstatus').addClass('green-border');
		
		  alert("Select Proper Status");
	}
			
		else if(villid === 'null' || villid === '' || villid === null)
		{
			$('#uvillagename').removeClass('green-border');
			$('#uselectstatus').removeClass('green-border');
			$('#udescription').removeClass('green-border');
		  alert("Refresh the page and try again");
	}
		else{
			
			  dataString1="villid="+villid+"&villagename="+villagename+"&description="+description1+"&depstatus="+sta1;
			  $.ajax({
		       type:"POST",
		        url:"UpdateVillageName",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#updateyearbtn").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

function villagenamedelete(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteVillageName",
    		type:"post",
    		data:"values="+value,
    		async: false,
    		success:function(data){
    		$(".content-wrapper").html(data);
    		}
    		
    		});
    }
    return false;
}

$(document).ready(function(){
	  $("#staffcategory").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "staffcategory.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addstaffcategory()
{	
	let staffcategory=$('#stcatname').val();
	let description=$('#description').val();
	if(staffcategory==='null' || staffcategory===''||staffcategory===null || staffcategory===0)
	  {
	  alert("Enter proper Staff Category details");
	  $('#stcatname').addClass('green-border');
		$("#stcatname").fadeIn("slow");
		return false;
	  }
	else if(description==='null' || description===''||description===null)
		{
		 alert("Enter proper description");
		  $('#stcatname').removeClass('green-border');
		  $('#description').addClass('green-border');
			$("#description").fadeIn("slow");
			return false;
		}
	else
		{
		$('#stcatname').removeClass('green-border');
		  $('#description').removeClass('green-border');
		   var dataString="staffcategory="+staffcategory+"&description="+description;
		  $.ajax({
	     type:"POST",
	      url:"AddStaffCategory",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}

//TODO Check all the id for add and update the values in each every jsp page

//VILLAGE UPDATE
$(document).ready(function(){
	
	$(".updatestaffcategory").click(function(){
			  
	/* $("#updatedept-modal").modal("show") */
		 var stcatid=$(this).attr('id'); 
	$.ajax({
	url:"staffcategory.jsp",
	type:"post",
	data:"stcatid="+stcatid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});


function updatestaffcategory()
{
	let stcatid=$("#ustcatid").val(); 
	let staffcategory = $("#ustcatname").val();
	let sta1=$("#uselectstatus").val();
	let description1=$("#udescription").val();
	

	
		if(staffcategory === 'null' || staffcategory === '' || staffcategory === null || staffcategory===0)
			{
			$('#ustcatname').addClass('green-border');
			alert("Enter proper Staff Category");
			}
		
		else if(description1 === 'null' || description1 === '' || description1 === null || description1===0)
		{
		$('#ustcatname').removeClass('green-border');
		$('#uselectstatus').removeClass('green-border');
		$('#udescription').addClass('green-border');
		 alert("Enter valid description");
	}
		
		else if(sta1 === 'null' || sta1 === '' || sta1 === null || sta1===0)
		{
		$('#ustcatname').removeClass('green-border');
		$('#udescription').removeClass('green-border');
		$('#uselectstatus').addClass('green-border');
		
		  alert("Select Proper Status");
	}
			
		else if(stcatid === 'null' || stcatid === '' || stcatid === null)
		{
			$('#ustcatname').removeClass('green-border');
			$('#uselectstatus').removeClass('green-border');
			$('#udescription').removeClass('green-border');
		  alert("Refresh the page and try again");
	}
		else{
			
			  dataString1="stcatid="+stcatid+"&staffcategory="+staffcategory+"&description="+description1+"&depstatus="+sta1;
			  $.ajax({
		       type:"POST",
		        url:"UpdateStaffCategory",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#updateyearbtn").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

function staffcategorydelete(id) {

  if (confirm("Are you sure?, Do you want to delete this item?")) {
  	var value=id;
  	
  		$.ajax({
  		url:"DeleteStaffCategory",
  		type:"post",
  		data:"values="+value,
  		async: false,
  		success:function(data){
  		$(".content-wrapper").html(data);
  		}
  		
  		});
  }
  return false;
}