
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
    $(this).html($(this).html().replace("inactive", "<span class='badge bg-danger badge-pill'>notactive</span>"));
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

$("td span:contains('ot')").each(function () {
    $(this).html($(this).html().replace("ot", "<span class='badge badge-warning badge-pill'>ot</span>"));
	});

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
	
$(".modal-body input,select").each(function(){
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
    alert("Please fill in all the required fields (indicated by *)");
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
	
	$(".editdep").click(function(){
			  
	/* $("#updatedept-modal").modal("show") */
		 var depid=$(this).attr('id'); 
	$.ajax({
	url:"departments.jsp",
	type:"post",
	data:"gdepid="+depid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// department update details
function updatedepart()
{
	var dataString1;
var isFormValid1;
$(document).ready(function() {
	
$(".modal-body #updatedeptmodal input,select").each(function(e){
	
	
	
	var depid1=$("#udepid").val(); 
	var abbre1 = $("#uabbre").val();
	var depcode1=$("#udepcode").val();
	var sta1=$("#uselectstatus").val();
	var description1=$("#udescription").val();
	
	if(abbre1==""){
		
		alert("Enter department name");
		 $("#uabbre").focus();
		return false;
		}
	
	if(depcode1==""){
		alert("Enter depcode");
		 $("#udepcode").focus();
		return false;
		
	}
		   
	   if(description1==""){
			 alert("Enter Description");
			 $("#udescription").focus();
			return false;
		}
	   
	   
	   if(sta1==""){
			 alert("Select any one status");
			 $("#uselectstatus").focus();
			return false;
		}
	   dataString1="gdepid="+depid1+"&abbrevation="+abbre1+"&depcode="+depcode1+"&description="+description1+"&depstatus="+sta1;
	  $.ajax({
       type:"POST",
        url:"UpdateDepartmentDetails",
        async: false,
        data: dataString1,
        
        success: function(data){
        	
        	isFormValid1=data;
        	 $("#updateyearbtn").attr("disabled", true);
        	       $('.content-wrapper').html(data);
   }
 });
e.preventDefault();
return true;
});

});
return isFormValid1;
 } 


// single deparatment delete
function deleteitem(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteDepartment",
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
// multiple delete values
$(document).ready(function() {
	let datastring;
    $(".muldeldep").click(function(){
       let test = new Array();
        $("input[name='depcheckbox']:checked").each(function() {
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
     url:"DeleteDepartment",
     async: false,
     data: "values="+test,
     success: function(data){
      $('.content-wrapper').html(data);
}
 });
 }
    });
});


// employee page
$(document).ready(function(){
	  $("#empdetails").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let status='active';
  $.ajax({url: "empbasicdetails.jsp?status="+status, 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});
});

// employee code and increase value
function getempcode()
{
		$(document).ready(function() {
		$('#empcode, .empcode').find('input').remove();
		$('#empcode, .empcode').find('label').remove();
		$('.empcode').remove();
		let depid=$('#empdep').val();
		$.ajax({
						method:'POST',
			            url: "GetEmpIDIncre",
			            data:{depid:depid},
			              dataType: 'json',
			              success : function(json) {
			 	          var info1=json.data;
			 	         $.each(info1, function(index, element) {
				           $('#empdep').after('<div class="form-group p-0 empcode"><label for="empcode">Employee ID</label><input class="form-control p-0" type="text" id="empcode" name="empcode"style="color:red;font-weight: bold;font-size:25px;" value="'+element.empcodevalue+'" readonly/></div>');
				          });
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        	   $('#empdep').after('<input type="text" disabled="disabled" value="No Value"/>');
				 	       }
			          });
			});
}

// same as com add to perma address
$("#clickme").click(function() {
	  var text = $('#commadd').val();
	  $('#permaadd').val(text);
	});

function addempdetails()
{

	let depid=$('#empdep').val();
	let empcode=$('#empcode').val();
	let empname=$('#empname').val();
	let edate=$('#edate').val();
	let gender=$('#gender').val();
	let fathername=$('#fathername').val();
	let mothername=$('#mothername').val();
	let maritsta=$('#maritsta').val();
	let spousename=$('#spousename').val();
	let blood=$('#blood').val();
	let empmob=$('#empmob').val();
	let empmoba=$('#empmoba').val();
	let commadd=$('#commadd').val();
	let permaadd=$('#permaadd').val();
	let village=$('#getvillage').val();
	let dateofjoin=$('#dateofjoin').val();
	let aatharno=$('#aatharno').val();
	let pan=$('#pan').val();
	let status="active";

	alert(village);
	if(depid==='null' || depid===''||depid===null || depid===0)
	  {
	  alert("Select proper Department");
	  $('#empdep').addClass('green-border');
		return false;
	  }
    else if(empcode==='null' || empcode===''||empcode===null || empcode===0)
	  {
	  alert("reFresh the page and try again");
	  $('#empcode').addClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
    else if(empname==='null' || empname===''||empname===null || empname===0)
	  {
	  alert("Enter proper employee name");
	  $('#empname').addClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
    else if(edate==='null' || edate===''||edate===null || edate===0)
	  {
	  alert("Enter proper employee date of birth");
	  $('#edate').addClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
    else if(gender==='null' || gender===''||gender===null || gender===0)
	  {
	  alert("Select proper gender");
	  $('#gender').addClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
    else if(fathername==='null' || fathername===''||fathername===null || fathername===0)
	  {
	  alert("Enter proper father name");
	  $('#fathername').addClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
    else if(mothername==='null' || mothername===''||mothername===null || mothername===0)
	  {
	  alert("Enter proper mother name");
	  $('#mothername').addClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
    else if(maritsta==='null' || maritsta===''||maritsta===null || maritsta===0)
	  {
	  alert("Select proper Status");
	  $('#maritsta').addClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
    else if(spousename==='null' || spousename===''||spousename===null || spousename===0)
	  {
	  alert("Enter proper spouce name");
	  $('#spousename').addClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }

    else if(blood==='null' || blood===''||blood===null || blood===0)
	  {
	  alert("Select proper blood group");
	  $('#blood').addClass('green-border');
    $('#spousename').removeClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
    else if(empmob==='null' || empmob===''||empmob===null || empmob===0)
	  {
	  alert("Enter proper employee mobile no");
	  $('#empmob').addClass('green-border');
    $('#blood').removeClass('green-border');
    $('#spousename').removeClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
    else if(empmoba==='null' || empmoba===''||empmoba===null || empmoba===0)
	  {
	  alert("Enter proper employee alternate mobile no");
	  $('#empmoba').addClass('green-border');
    $('#empmob').removeClass('green-border');
    $('#blood').removeClass('green-border');
    $('#spousename').removeClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }

  else if(commadd==='null' || commadd===''||commadd===null || commadd===0)
	  {
	  alert("Enter proper employee communication address");
	  $('#commadd').addClass('green-border');
  $('#empmoba').removeClass('green-border');
    $('#empmob').removeClass('green-border');
    $('#blood').removeClass('green-border');
    $('#spousename').removeClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }

  else if(permaadd==='null' || permaadd===''||permaadd===null || permaadd===0)
	  {
	  alert("Enter proper employee permanent address");
	  $('#permaadd').addClass('green-border');
  $('#commadd').removeClass('green-border');
  $('#empmoba').removeClass('green-border');
    $('#empmob').removeClass('green-border');
    $('#blood').removeClass('green-border');
    $('#spousename').removeClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }

  else if(village==='null' || village===''||village===null || village===0)
	  {
	  alert("Enter proper employee village");
	  $('#getvillage').addClass('green-border');
  $('#permaadd').removeClass('green-border');
  $('#commadd').removeClass('green-border');
  $('#empmoba').removeClass('green-border');
    $('#empmob').removeClass('green-border');
    $('#blood').removeClass('green-border');
    $('#spousename').removeClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
  else if(dateofjoin==='null' || dateofjoin===''||dateofjoin===null || dateofjoin===0)
	  {
	  alert("Enter proper employee dateof joining");
	  $('#dateofjoin').addClass('green-border');
  $('#village').removeClass('green-border');
  $('#permaadd').removeClass('green-border');
  $('#commadd').removeClass('green-border');
  $('#empmoba').removeClass('green-border');
    $('#empmob').removeClass('green-border');
    $('#blood').removeClass('green-border');
    $('#spousename').removeClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }

  else if(aatharno==='null' || aatharno===''||aatharno===null || aatharno===0)
	  {
	  alert("Enter proper employee aathaar no");
	  $('#aatharno').addClass('green-border');
  $('#dateofjoin').removeClass('green-border');
  $('#village').removeClass('green-border');
  $('#permaadd').removeClass('green-border');
  $('#commadd').removeClass('green-border');
  $('#empmoba').removeClass('green-border');
    $('#empmob').removeClass('green-border');
    $('#blood').removeClass('green-border');
    $('#spousename').removeClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }

  else if(pan==='null' || pan===''||pan===null || pan===0)
	  {
	  alert("Enter proper PAN no");
	  $('#pan').addClass('green-border');
  $('#aatharno').removeClass('green-border');
  $('#dateofjoin').removeClass('green-border');
  $('#village').removeClass('green-border');
  $('#permaadd').removeClass('green-border');
  $('#commadd').removeClass('green-border');
  $('#empmoba').removeClass('green-border');
    $('#empmob').removeClass('green-border');
    $('#blood').removeClass('green-border');
    $('#spousename').removeClass('green-border');
    $('#maritsta').removeClass('green-border');
    $('#mothername').removeClass('green-border');
    $('#fathername').removeClass('green-border');
    $('#gender').removeClass('green-border');
    $('#edate').removeClass('green-border');
    $('#empname').removeClass('green-border');
    $('#empcode').removeClass('green-border');
    $('#empdep').removeClass('green-border');
		return false;
	  }
	
	
  else{	
	  $('#pan').removeClass('green-border');
	  $('#aatharno').removeClass('green-border');
	  $('#dateofjoin').removeClass('green-border');
	  $('#village').removeClass('green-border');
	  $('#permaadd').removeClass('green-border');
	  $('#commadd').removeClass('green-border');
	  $('#empmoba').removeClass('green-border');
	    $('#empmob').removeClass('green-border');
	    $('#blood').removeClass('green-border');
	    $('#spousename').removeClass('green-border');
	    $('#maritsta').removeClass('green-border');
	    $('#mothername').removeClass('green-border');
	    $('#fathername').removeClass('green-border');
	    $('#gender').removeClass('green-border');
	    $('#edate').removeClass('green-border');
	    $('#empname').removeClass('green-border');
	    $('#empcode').removeClass('green-border');
	    $('#empdep').removeClass('green-border');
	    
	    dataString1="depid="+depid+"&empcode="+empcode+"&empname="+empname+"&edate="+edate+
	    "&gender="+gender+"&fathername="+fathername+"&mothername="+mothername+
	    "&maritsta="+maritsta+"&spousename="+spousename+"&blood="+blood+ 
	    "&empmob="+empmob+"&empmoba="+empmoba+"&commadd="+commadd+ 
	    "&permaadd="+permaadd+"&village="+village+"&dateofjoin="+dateofjoin+ 
	    "&aatharno="+aatharno+"&pan="+pan+"&status="+status;
         $.ajax({
                      url:"AddEmployeeBasicDetails",
                      type: "post",
                      data: dataString1,
                      success: function(data){
                     $(".content-wrapper").html(data);	
                
                      	}
});
  }

}
// update employee form
$(document).ready(function(){
	
	$(".editempup").click(function(){
		 

		 var empid=$(this).attr('id'); 
		 
		let status="active";
	$.ajax({
	url:"empbasicdetails.jsp",
	data:"empidvalue1="+empid+"&status="+status,
	type:"post",	
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}

	});
	});
});

// update Employee details form
$(document).ready(function(){
	let uempid=$("#uempidval").val();

	$("#admitempupdateform").validate({
	rules:{
		
		uempname:{
			required:true,
			maxlength:49
		},
		udob:
			{
			required:true,
			},
			ugender:{
				required:true,
				},
			
				ufathername:{
				required:true,
				maxlength:19
			},
			
			umothername:{
				required:true,
				},
				umarit:
				{
				required:true,
				
				},
		
				uspouse:{
				required:true,
				},
				ublood:
				{
				required:true,
				},
				umobno:{
					required:true,
				   	maxlength:10,
					digits: true
					},
				
					ualmobno:{
					required:true,
					maxlength:10,
					digits: true
					},
					ucommadd:{
						required:true,
						maxlength:199
						},
						upermaadd:
						{
						required:true,
						maxlength:199
						},
						
						udoj:
					{
					required:true,
					},
					uaathar:{
					required:true,
					digits: true,
					maxlength:12
					},
					upan:{
						required:true,
						}
		
		
	},
	messages: {
		
		uempname:{
			required:"Enter Proper Employee Name with initial",
			maxlength:"You crossed Maximum length"
		},
		udob:
			{
			required:"Select Proper employee date of birth",
			},
			ugender:{
				required:"Select proper gender",
				},
			
				ufathername:{
				required:"Enter proper Employee's Father name",
				maxlength:"You crossed maximum length"
			},
			
			umothername:{
				required:"Enter Proper Employee's Mother name",
				},
				umarit:
				{
				required:"select proper marital status",
				
				},
		
				uspouse:{
				required:"Enter spouse name husband name or wife name",
				},
				ublood:
				{
				required:"Select Proper employee's blood group",
				},
				umobno:{
					required:"Enter employee mobile no",
				   	maxlength:"You crossed maximum length",
					digits: "Enter numbers only"
					},
				
					ualmobno:{
					required:"Enter Employee alternate mobile no",
					maxlength:"you crossed maximum length",
					digits: "Enter numbers only"
					},
					ucommadd:{
						required:"Enter proper Communication address",
						maxlength:"You crossed maximum length"
						},
						upermaadd:
						{
						required:"Enter proper permanent address",
						maxlength:"You crossed maximum length"
						},
						
						udoj:
					{
					required:"Enter proper Employee's date of join",
					},
					uaathar:{
					required:"enter proper aadhaar no",
					digits: "Number only allowed",
					maxlength:"You crossed maximum length"
					},
					
					upan:{
						required:"Enter Proper pan number",
						},
		
			},
	 submitHandler: function(form) {
		 values = $(form).serialize();
         $.ajax({
                      url:"UpdateEmployeeBasicDetails?uempidvalue="+uempid,
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
         
         
	 }
});
	 }
});	
});	

// Employee delete page
function deleteempdetails(id) {

    if (confirm("Are you sure?, Do you want to delete this employee?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteEmployee",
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

// Employee image add page
$(document).ready(function(){
	
	  $("#empphoto").unbind("click").click(function(){
	  $.ajax({url: "employeeimageadd.jsp", 
  	success: function(result){
    $(".content-wrapper").html(result);
  }});
});
});
// Employee image add pop up
$(document).ready(function(){

	$(".stuimageadd").click(function(){
	
		 var empid=$(this).attr('id'); 
		
	$.ajax({
	url:"employeeimageadd.jsp?empid="+empid,
	type:"post",
	data:"empid="+empid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});
// Employee image add

function employeeimageadd()
{
$(document).ready(function(){
	 // $("#employeeimageadd").unbind("click").click(function(){
		  var empid=document.getElementById("umempid").value;
var fd = new FormData();  
let filesize=($("#stufile")[0].files[0].size / 1024);
if(filesize<50)
	{
fd.append('file', $('#stufile')[0].files[0] );
}
else
	{
	alert("Image File maximum size must be 50 kb");
	return false;
	}
$.ajax({
url: 'AddEmployeeImage?empid='+empid,
data: fd,
processData: false,
contentType: false,
type: 'POST',
success: function(data){
	/* alert(data); */
	  $(".content-wrapper").html(data);
  }
});
});
/* }); */
}
// Employee Image update
$(document).ready(function(){
	  $("#empimguppage").unbind("click").click(function(){
		  let status="active";
	  $.ajax({url: "employeeimageupdate.jsp?status="+status, 
	success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

// Student image update pop up
$(document).ready(function(){
	$(".empimgup").click(function(){
		/* $("#stuimagepopup-modal").modal("show") */
		 var empid=$(this).attr('id'); 
		let status="active";
	$.ajax({
	url:"employeeimageupdate.jsp?empid="+empid,
	type:"post",
	data:"empid="+empid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// student image update
function studentphotoupddate()
{
$(document).ready(function(){
	 // $("#studentphotoupddate").unbind("click").click(function(){
		  var stuid=document.getElementById("imstuid").value;
		  
var fd = new FormData();  
let filesize=($("#file")[0].files[0].size / 1024);
if(filesize<50)
	{
fd.append('file', $('#file')[0].files[0] );
}
else
	{
	alert("Image File maximum size must be 50 kb");
	return false;
	}
$.ajax({
url: 'UpdateEmployeeImage?empid='+stuid,
data: fd,
processData: false,
contentType: false,
type: 'POST',
success: function(data){
	 
	  $(".content-wrapper").html(data);
}
});
});
/* }); */
}
// village page
$(document).ready(function(){
	  $("#village").unbind("click").click(function(e){
	  e.preventDefault();
	  e.stopPropagation();
$.ajax({url: "village.jsp", async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});


// add village
function addvillage()
{
var isFormValid = true;
$(document).ready(function() {
	
$(".modal-body input,select").each(function(){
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
    alert("Please fill in all the required fields (indicated by *)");
}
else{
	var villagen = $("#villagename").val();
	
	  var description=$("#description").val();
	   var sta=$("#selectstatus").val();
	   
	var dataString="villageg="+villagen+"&description="+description+"&depstatus="+sta;
	
	$.ajax({
       type:"POST",
        url:"AddVillage",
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
// Village update
$(document).ready(function(){
	
	$(".editillage").click(function(){
			  
	/* $("#updatedept-modal").modal("show") */
		 var villid=$(this).attr('id'); 
	$.ajax({
	url:"village.jsp",
	type:"post",
	data:"gvillid="+villid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});
// village update details
function updatevillage()
{
	var dataString1;
var isFormValid1;
$(document).ready(function() {
	
$(".modal-body #updatevillmodal input,select").each(function(e){
	
	var depid1=$("#udepid").val(); 
	var abbre1 = $("#uabbre").val();
	var sta1=$("#uselectstatus").val();
	var description1=$("#udescription").val();
	
	if(abbre1==""){
		
		alert("Enter Village Name");
		 $("#uabbre").focus();
		return false;
		}
	
	
		   
	   if(description1==""){
			 alert("Enter Description");
			 $("#udescription").focus();
			return false;
		}
	   
	   
	   if(sta1==""){
			 alert("Select any one status");
			 $("#uselectstatus").focus();
			return false;
		}
	   dataString1="gdepid="+depid1+"&abbrevation="+abbre1+"&description="+description1+"&depstatus="+sta1;
	  $.ajax({
       type:"POST",
        url:"UpdateVillageDetails",
        async: false,
        data: dataString1,
        
        success: function(data){
        	
        	isFormValid1=data;
        	 $("#updateyearbtn").attr("disabled", true);
        	       $('.content-wrapper').html(data);
   }
 });
e.preventDefault();
return true;
});

});
return isFormValid1;
 } 


// single village delete
function deleteVill(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteVillage",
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
// daily kg entry
$(document).ready(function(){
	  $("#dailybulkkg").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "dailykgentry.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

/*
 * //employee list
 * 
 * $(document).ready(function() { $('.emplist').click(function (){
 * $('#empvaluesget').find('tr').remove(); let depid=$('#kgdepartment').val();
 * let depname=$("#kgdepartment>option:selected").text(); let
 * datevalue=$("#atdate").val(); let status1="active";
 * 
 * if(depid === 'null' || depid === '' || depid === null) {
 * $('#selcardbody').addClass('green-border'); alert("Select proper
 * department"); } if(datevalue === 'null' || datevalue === '' || datevalue ===
 * null) { $('#selcardbody').addClass('green-border'); alert("Choose proper
 * date"); } else{ $('#selcardbody').removeClass('green-border'); let
 * data=status1+datevalue $.ajax({ type: "GET", url:
 * "GetEmployeeList?status1="+status1, dataType: 'json', success :
 * function(json) { var info1=json.data; if(info1 == 0) {
 * $('#empvaluesget').append('<tr><td>No Records</td><td>No Records</td><td>No
 * Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>') }
 * else { let count=1; $.each(info1, function(index, element) { var info =
 * element.jsonString; $.each(info1, function(index, element) { });
 * $('#empvaluesget').append('<tr><td>'+count+'</td><td><input
 * type="checkbox" name="checkbox" value="'+element.dgempid+'"/></td><td>'+element.dgempcode+ '</td><td id="empname">'+element.dgempname+'</td><td id="kgvalue"><input
 * type="text" name="kgvalue" onkeypress="return event.charCode >= 48 &&
 * event.charCode <= 57" value="0"/></td></tr>')
 * 
 * $('#empvaluesget').append('<tr><td>'+count+'</td><td><input
 * type="checkbox" name="checkbox" value="'+element.dgempid+'"/></td><td>'+element.dgempcode+ '</td><td><img
 * src="data:image/jpeg;base64,'+element.dgempphoto+'" alt="image" id="preview"
 * name="stuphotovalue" style="width:100px; height:100px;"></img></td><td id="empname">'+element.dgempname+'</td><td id="kgvalue"><input
 * type="text" name="kgvalue" onkeypress="return event.charCode >= 48 &&
 * event.charCode <= 57" value="0"/></td></tr>')
 * 
 * count++; }); } }, async: false, global: false, error: function () {
 * $('#empvaluesget').append('<tr><td>No Records</td><td>No Records</td><td>No
 * Records</td><td>No Records</td><td>No Records</td></tr>') } }); }
 * }); });
 */

// SAVE KG VALUE INTO database
function addkgvalue()
{
	
	let datevalue=$('#atdate').val();
	

  
	 var empid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	empid.push($(this).val());
	    });
	    var kgvalue = [];
	    $.each($("input[name='kgvalue']"), function(){
	    	kgvalue.push($(this).val());
	    });
	    
	    
  let length=empid.length;
  
  if(datevalue==='null' || datevalue===''||datevalue===null)
	  {
	  alert("Select proper date");
	  $('#selcardbody').addClass('green-border');
		$("#selcardbody").fadeIn("slow");
	  }
  else if(empid === 'null' || empid === '' || empid === null ||empid===0 || kgvalue === 'null' || kgvalue === '' || kgvalue === null || kgvalue.length===0)
		{
		alert("Check these values Select these fields");
		$('#studenttable').addClass('green-border');
		 $('#selcardbody').removeClass('green-border');
		$("#selcardbody").fadeIn("slow");
		return false;
		}
  else if(length === 'null' || length === '' || length===null || length == 0)
  {
  	$('#selcardbody').removeClass('green-border');
  alert("select proper employees into checkbox");
	$('#studenttable').addClass('green-border');
  return false;
  }
  else{
  	$('#selcardbody').removeClass('green-border');
  	$('#studenttable').removeClass('green-border');
	   var dataString="empid="+empid+"&kgvalue="+kgvalue+"&datevalue="+datevalue;
	  $.ajax({
     type:"POST",
      url:"AddDailyKGEntry",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
  }
}

// update Daily Kg Value
$(document).ready(function(){
	  $("#dailykgvalueupdate").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "updatedailykg.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});


function getempinfokg(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	$('#machinecode').val('');
	$('#hiddenmid').val('');
	$('#getvalue').remove();
	$('#kgoldvalue').remove();
	$('#curkgvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();
	$('.kgoldvalue').remove();
	
	$('.curkgvalue').remove();
	$('.hiddendekgid').remove();
	$('#hiddendekgid').remove();
	$('#kgoldvalue, .kgoldvalue').find('label').remove();
	$('#curkgvalue, .curkgvalue').find('label').remove();
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetEmployeeKGInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#kgoldvalue').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#kgemplist').after('<div class="form-group p-0 kgoldvalue"><label for="kgoldvalue">Old KG Value</label><input class="form-control p-0" type="text" readonly id="kgoldvalue" name="kgoldvalue" value="'+element.ukgempkg+'"/></div>')
              $('#kgoldvalue').after('<div class="form-group p-0 curkgvalue"><label for="curkgvalue">Current KG</label><input class="form-control p-0" type="number" id="curkgvalue" name="curkgvalue" min="0" max="99" onkeypress="return event.charCode == 46 || (event.charCode >= 48 && event.charCode <= 57)" onKeyUp="if(this.value>99){this.value="99";}else if(this.value<0){this.value="0";}" value=""/></div>')
              $('#curkgvalue').after('<div class="form-group p-0 hiddendekgid"><input class="form-control p-0" type="hidden" id="hiddendekgid" name="hiddendekgid" value="'+element.udekgid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.ukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#kgoldvalue').append('error')
              	               }
          });
	
	$.ajax({
	     method: "GET",
           url: "GetEmployeeMachineInfo",
           data:{empidvalue:empidvalue},
           dataType: 'json',
           success : function(json) {
            var info1=json.data;
            if(info1 == 0)
    	   {
           		$('#machinecode').val('Not Allotted');
                 	$('#hiddenmid').val('');
                 	//$('#totalkg').val('Not Allotted');
    	
    	   }
       else
    	   {
           $.each(info1, function(index, element) {
           var info = element.jsonString;
           $.each(info1, function(index, element) {
           });

           $('#machinecode').val(element.maempmachinecode);
           $('#hiddenmid').val(element.maempmachinemid);
          // $('#totalkg').val(element.maempmachinetotalkg);
          });
    	   }
           },
           async: false,
           global: false,
           error: function () {
           	$('#machinecode').val('error');
           	$('#hiddenmid').val('error');
           	// $('#totalkg').val('error');
           	               }
       });
	}
	
	}
function updateempkg()
{
	let datevalue=$('#udatevalue').val();
	let curkgvalue=$('#curkgvalue').val();
	let empid=$('#kgemplist').val();
	let dekgid=$(':hidden#hiddendekgid').val();
	let mid=$('#hiddenmid').val();
	let kgoldvalue=$('#kgoldvalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#kgemplist').addClass('green-border');
		  alert("Select Proper Employee");
	}
		else if(curkgvalue === 'null' || curkgvalue === '' || curkgvalue === null)
	{
			$('#udatevalue').removeClass('green-border');
			$('#kgemplist').removeClass('green-border');
	$('#curkgvalue').addClass('green-border');
	  alert("Enter Proper value");
}
	
		else if(dekgid === 'null' || dekgid === '' || dekgid === null)
		{
				$('#udatevalue').addClass('green-border');
				$('#kgemplist').addClass('green-border');
		$('#curkgvalue').addClass('green-border');
		  alert("Refresh the page and try again");
	}
		else if(mid === 'null' || mid === '' || mid === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
		$('#machinecode').addClass('green-border');
		  alert("Machine not alloted or Refresh the page and try again");
	}
		
		else{
			
			dataString1="dekgid="+dekgid+"&curkgvalue="+curkgvalue+"&mid="+mid+"&kgoldvalue="+kgoldvalue;
			  $.ajax({
		       type:"POST",
		        url:"UpdateDailyKGEntry",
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

// Daily Quick entry Value
$(document).ready(function(){
	  $("#todayquickentry").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "dailyquickentry.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function quckentryempphoto(empid)
{
let empidvalue=empid;
$('#machinecode').val('');
$('#hiddenmid').val('');
$('#totalkg').val('');
$('#empohoto').remove();
$('.empohoto').remove();	
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#kgemplist').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#kgemplist').removeClass('green-border');
		
	$.ajax({
	     method: "GET",
              url: "GetEmployeePhoto",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	
	$.ajax({
	     method: "GET",
             url: "GetEmployeeMachineInfo",
             data:{empidvalue:empidvalue},
             dataType: 'json',
             success : function(json) {
              var info1=json.data;
              if(info1 == 0)
      	   {
      	  $('#machinecode').val('Not Allotted');
      	$('#hiddenmid').val('');
      	$('#totalkg').val('Not Allotted');
      	   }
         else
      	   {
             $.each(info1, function(index, element) {
             var info = element.jsonString;
             $.each(info1, function(index, element) {
             });

             $('#machinecode').val(element.maempmachinecode);
             $('#hiddenmid').val(element.maempmachinemid);
             $('#totalkg').val(element.maempmachinetotalkg);
            });
      	   }
             },
             async: false,
             global: false,
             error: function () {
             	$('#machinecode').val('error');
             	$('#hiddenmid').val('error');
             	$('#totalkg').val('error');
             	               }
         });
	
	}
	
		
}

function datebasenempphoto(empid)
{
let empidvalue=empid;
$('#machinecode').val('');
$('#hiddenmid').val('');
$('#totalkg').val('');

$('#empohoto').remove();
$('.empohoto').remove();	
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#empbulkid').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#empbulkid').removeClass('green-border');
		
	$.ajax({
	     method: "GET",
              url: "GetEmployeePhoto",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records');
       
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	
	$.ajax({
	     method: "GET",
            url: "GetEmployeeMachineInfo",
            data:{empidvalue:empidvalue},
            dataType: 'json',
            success : function(json) {
             var info1=json.data;
             if(info1 == 0)
     	   {
            		$('#machinecode').val('Not Allotted');
                  	$('#hiddenmid').val('');
                  	$('#totalkg').val('Not Allotted');
     	
     	   }
        else
     	   {
            $.each(info1, function(index, element) {
            var info = element.jsonString;
            $.each(info1, function(index, element) {
            });

            $('#machinecode').val(element.maempmachinecode);
            $('#hiddenmid').val(element.maempmachinemid);
            $('#totalkg').val(element.maempmachinetotalkg);
           });
     	   }
            },
            async: false,
            global: false,
            error: function () {
            	$('#machinecode').val('error');
            	$('#hiddenmid').val('error');
            	 $('#totalkg').val('error');
            	               }
        });
	
	}
	
		
}

function quickkgentry(empid)
{
let empidvalue=empid;

$('#empohoto').remove();
$('.empohoto').remove();	
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#kgemplist').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#kgemplist').removeClass('green-border');
		
	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="data:image/jpeg;base64,'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	}
	
		
}

function dailyquickentry(empid)
{
let empidvalue=empid;

$('#empohoto').remove();
$('.empohoto').remove();	
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null  || empidvalue===0)
	{
	$('#kgemplist').addClass('green-border');
	  alert("Select proper employee");
}
	else if(kgvalue === 'null' || kgvalue === '' || kgvalue === null)
		{
		$('#kgemplist').removeClass('green-border');
		$('#kgvalue').addClass('green-border');
		  alert("Select proper employee");
		}
	else{
		$('#kgemplist').removeClass('green-border');
		$('#kgvalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue,kgvalue:kgvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="data:image/jpeg;base64,'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	}
	
		
}

function dailydatekgentry(empid)
{
let empidvalue=empid;
$('#empohoto').remove();
$('.empohoto').remove();	
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#kgemplist').addClass('green-border');
	  alert("Select proper employee");
}
	else{
		$('#kgemplist').removeClass('green-border');
		$('#kgvalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="data:image/jpeg;base64,'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	}
	
		
}

function addquickkg()
{
	let empid=$('#kgemplist').val();
	let kgvalue=$('#kgvalue').val();
	let mid=$('#hiddenmid').val();
	if(empid==='null' || empid===''||empid===null || empid===0)
	  {
	  alert("Select proper employee");
	  $('#kgemplist').addClass('green-border');
		$("#kgemplist").fadeIn("slow");
		return false;
	  }
	else if(kgvalue==='null' || kgvalue===''||kgvalue===null)
		{
		 alert("Enter KG Value");
		  $('#kgemplist').removeClass('green-border');
		  $('#kgvalue').addClass('green-border');
			$("#kgvalue").fadeIn("slow");
			return false;
		}
	else if(mid==='null' || mid===''||mid===null||mid===0)
		{
		alert("Allot Machine first");
		  $('#kgemplist').removeClass('green-border');
		  $('#kgvalue').removeClass('green-border');
		  $('#machinecode').addClass('green-border');
		}
	else
		{
		$('#kgemplist').removeClass('green-border');
	  	$('#kgvalue').removeClass('green-border');
	  	$('#machinecode').removeClass('green-border');
		   var dataString="empid="+empid+"&kgvalue="+kgvalue+"&mid="+mid;
		  $.ajax({
	     type:"POST",
	      url:"AddDailyQuickKGEntry",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}

// quick entry with date
function addquickkgdate()
{
	let datevalue=$(':hidden#hiddendate').val();
	let empid=$('#empbulkid').val();
	let kgvalue=$('#kgvalue').val();
	let mid=$('#hiddenmid').val();
	if(datevalue==='null' || datevalue===''||datevalue===null)
	  {
	  alert("Select proper date");
	  $('#udatevalue').addClass('green-border');
		$("#udatevalue").fadeIn("slow");
		return false;
	  }
	
	else if(empid==='null' || empid===''||empid===null || empid===0)
	  {
	  alert("Select proper employee");
	  $('#udatevalue').removeClass('green-border');
	  $('#empbulkid').addClass('green-border');
		$("#empbulkid").fadeIn("slow");
		return false;
	  }
	else if(kgvalue==='null' || kgvalue===''||kgvalue===null)
		{
		 alert("Select proper employee");
		  $('#empbulkid').removeClass('green-border');
		  $('#kgvalue').addClass('green-border');
			$("#kgvalue").fadeIn("slow");
			return false;
		}
	else if(mid==='null' || mid===''||mid===null||mid===0)
	{
	alert("Allot Machine first");
	  $('#empbulkid').removeClass('green-border');
	  $('#kgvalue').removeClass('green-border');
	  $('#machinecode').addClass('green-border');
	}
	else
		{
		$('#empbulkid').removeClass('green-border');
	  	$('#kgvalue').removeClass('green-border');
		   var dataString="empid="+empid+"&kgvalue="+kgvalue+"&datevalue="+datevalue+"&mid="+mid;
		  $.ajax({
	     type:"POST",
	      url:"AddDailyDateKGEntry",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}

// today kg report
$(document).ready(function(){
	  $("#todaykgreprt").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"todaykgreport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// date wise kg report
$(document).ready(function(){
	  $("#datekgreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"singledatereport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});
// date wise report
function viewdatewreport()
{
$(document).ready(function() {
	    let datevalue=$('#datereport').val();
	    if(datevalue==='null' || datevalue===''||datevalue===null)
		  {
		  alert("Choose proper date");
		  $('#datereport').addClass('green-border');
			$("#datereport").fadeIn("slow");
			return false;
		  }
	    else
	    	{
	    	  $('#datereport').removeClass('green-border');
	    $.ajax({
	    	url:"singledatereport.jsp?datevalue="+datevalue, 
	    	type:"post",
	    	data:"datevalue="+datevalue,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

// Employee Salary type
$(document).ready(function(){
	  $("#empsalarytype").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empsalarytype.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// SAVE Emp Sal Type INTO database
function empsaltype()
{
  
	 var empid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	empid.push($(this).val());
	    });
	   /*
		 * var kgvalue = []; $.each($("input[name='kgvalue']"), function(){
		 * kgvalue.push($(this).val()); });
		 */
	    let saltype=$('#saltype').val();
	    
  let length=empid.length;
  
  if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
		alert("Check these values Select these fields");
		$('#studenttable').addClass('green-border');
		 
		$("#selcardbody").fadeIn("slow");
		return false;
		}
  else if(length === 'null' || length === '' || length===null || length == 0)
  {
  	$('#selcardbody').removeClass('green-border');
  alert("select proper employees into checkbox");
	$('#studenttable').addClass('green-border');
  return false;
  }
  
  else if(saltype==='null' || saltype===''||saltype===null)
  {
  alert("Select proper Salary Type");
  $('#studenttable').removeClass('green-border');
  $('#saltype').addClass('green-border');
	$("#saltype").fadeIn("slow");
  }

  else{
  	$('#studenttable').removeClass('green-border');
  	$('#studenttable').removeClass('green-border');
  	$('#saltype').removeClass('green-border');
	   var dataString="empid="+empid+"&saltype="+saltype;
	  $.ajax({
     type:"POST",
      url:"AddEmpSalType",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
  }
}

// update employee salary type
$(document).ready(function(){
	  $("#upempsalarytype").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "updateempsaltype.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});
function getempoldemptype(empid)
{
	let empidvalue=empid;
	$('#getvalue').remove();
	$('#oldemptype').remove();
	$('#curkgvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();
	$('.oldemptype').remove();
	
	$('.curtype').remove();
	$('.hiddensalid').remove();
	$('#hiddensalid').remove();
	$('#oldemptype, .oldemptype').find('label').remove();
	$('#curtype, .curtype').find('label').remove();
	if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#emplist').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#emplist').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetEmployeeSalTypeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#oldemptype').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#emplist').after('<div class="form-group p-0 oldemptype"><label for="oldemptype">Old Employee Type</label><input class="form-control p-0" type="text" disabled="disabled" id="oldemptype" name="oldemptype" value="'+element.stsaltype+'"/></div>')
              $('#oldemptype').after('<div class="form-group p-0 curtype"><label for="curtype">Current Type</label><select class="form-control" id="curtype" name="curtype" required><option value="">Select Any One</option><option value="cih">Cash In-Hand</option><option value="bank">Bank</option></select></div>')
              $('#curtype').after('<div class="form-group p-0 hiddensalid"><input class="form-control p-0" type="hidden" id="hiddensalid" name="hiddensalid" value="'+element.stsalid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.stemphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#oldemptype').append('error')
              	               }
          });
	}
	
	}
function updateempsaltype()
{
	let curtype=$('#curtype').val();
	let empid=$('#emplist').val();
	let hiddensalid=$(':hidden#hiddensalid').val();
	
		if(curtype === 'null' || curtype === '' || curtype === null)
	{
	$('#curtype').addClass('green-border');
	  alert("Select proper Type");
}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#curtype').removeClass('green-border');
		$('#emplist').addClass('green-border');
		  alert("Select Proper Employee");
	}
			
		else if(hiddensalid === 'null' || hiddensalid === '' || hiddensalid === null)
		{
			$('#curtype').removeClass('green-border');
			$('#emplist').removeClass('green-border');
	
		  alert("Refresh the page and try again");
	}
		else{
			
			  dataString1="curtype="+curtype+"&empid="+empid+"&hiddensalid="+hiddensalid;
			  $.ajax({
		       type:"POST",
		        url:"UpdateEmpSalType",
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

// ADD EMPLOYEE BANK TYPE
$(document).ready(function(){
	  $("#empbankinfo").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empbankdetails.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// add employee bank details
$(document).ready(function(){
	$(".addbankdetails").click(function(){
	var empid=$(this).attr('id'); 
	let status="active";
	$.ajax({
	url:"empbankdetails.jsp?getvalueempid="+empid,
	type:"post",
	data:"getvalueempid="+empid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}

	});
	});
});

function addbankdetails()
{
	let hiempidval=$(':hidden#hiempidval').val();
	let accholdname=$('#accholdname').val();
	let bankname=$('#bankname').val();
	let accno=$('#accno').val();
	let ifsc=$('#ifsc').val();
	if(accholdname === 'null' || accholdname === '' || accholdname === null)
	{
	$('#accholdname').addClass('green-border');
	  alert("Enter proper Account holder name");
	}
		else if(bankname === 'null' || bankname === '' || bankname === null)
		{
				$('#accholdname').removeClass('green-border');
		$('#bankname').addClass('green-border');
		  alert("Enter Full bank name");
	}
			
		else if(accno === 'null' || accno === '' || accno === null)
		{
			$('#accholdname').removeClass('green-border');
			$('#bankname').removeClass('green-border');
			$('#accno').addClass('green-border');
		  alert("Enter full account no");
	}
		else if(ifsc === 'null' || ifsc === '' || ifsc === null)
		{
			$('#accholdname').removeClass('green-border');
			$('#bankname').removeClass('green-border');
			$('#accno').removeClass('green-border');
			$('#ifsc').addClass('green-border');
		  alert("Enter full IFS CODE");
		  return false;
	}
		else if(hiempidval === 'null' || hiempidval === '' || hiempidval === null || hiempidval===0)
		{
			$('#accholdname').removeClass('green-border');
			$('#bankname').removeClass('green-border');
			$('#accno').removeClass('green-border');
			$('#ifsc').removeClass('green-border');
			
		  alert("Refresh the whole page and try again");
	}
		else{
			$('#accholdname').removeClass('green-border');
			$('#bankname').removeClass('green-border');
			$('#accno').removeClass('green-border');
			$('#ifsc').removeClass('green-border');
			  dataString1="accholdname="+accholdname+"&bankname="+bankname+"&accno="+accno+"&ifsc="+ifsc+"&hiempidval="+hiempidval;
			  $.ajax({
		       type:"POST",
		        url:"UpdateEmployeeBankDetails",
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
// pf amount
$(document).ready(function(){
	  $("#setpfamount").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "pfamountfixing.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// add pf amount
function addpfamount()
{
	let pfamt=$('#pfamount').val();
	let fixingdate=$('#fixingdate').val();
	if(pfamt === 'null' || pfamt === '' || pfamt === null)
	{
		$('#pfamount').addClass('green-border');
		alert("Enter PF Amount");
	}
		else if(fixingdate === 'null' || fixingdate === '' || fixingdate === null)
		{
				$('#pfamount').removeClass('green-border');
				$('#fixingdate').addClass('green-border');
				alert("Enter Fixing Date");
		}
		else{
			$('#pfamount').removeClass('green-border');
			$('#fixingdate').removeClass('green-border');
			dataString1="pfamt="+pfamt+"&fixingdate="+fixingdate;
			  $.ajax({
		      type:"POST",
		      url:"AddPfAmountFixing",
		      async: false,
		      data: dataString1,
		          success: function(data){
		        	/*
					 * isFormValid1=data; $("#updateyearbtn").attr("disabled",
					 * true);
					 */
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

// update pfamount details
$(document).ready(function(){
	
	$(".editpfamtsta").click(function(){
		/* $("#updatepfamt-modal").modal("show") */
	var gpfid=$(this).attr('id'); 
		alert(gpfid);
	$.ajax({
	url:"pfamountfixing.jsp?gpfid="+gpfid,
	type:"post",
	data:"gpfid="+gpfid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// update pf amount
function updatepfamount()
{
	let pfid=$(':hidden#upfid').val();
	let status=$('#uselectstatus').val();
	if(status === 'null' || status === '' || status === null)
	{
		$('#uselectstatus').addClass('green-border');
		alert("Select PF amount status");
	}
	else
	{
		$('#uselectstatus').removeClass('green-border');
		dataString1="status="+status+"&pfid="+pfid;
		  $.ajax({
	      type:"POST",
	      url:"UpdatePfAmountFixing",
	      async: false,
	      data: dataString1,
	          success: function(data){
	        	$('.content-wrapper').html(data);
	   }
	 });
	}
}

// Delete pf amount
function deletepfamt(id) {

    if (confirm("Are you sure?, Do you want to delete this amount?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeletePfAmountFixing",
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

// add employee pf type
$(document).ready(function(){
	  $("#addemppfamt").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "addemptopf.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// SAVE Emp pf Type INTO database
function addemppftype()
{
  var pfid=$('#pfamttype').val();
   var empid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	empid.push($(this).val());
	    });
	/*
	 * var kgvalue = []; $.each($("input[name='kgvalue']"), function(){
	 * kgvalue.push($(this).val()); }); let saltype=$('#saltype').val();
	 */
	    
  let length=empid.length;
  
  if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
		alert("Check these values Select these fields");
		$('#studenttable').addClass('green-border');
		 
		$("#selcardbody").fadeIn("slow");
		return false;
		}
  
  else if(pfid === 'null' || pfid === '' || pfid === null)
	{
	alert("Check proper amount values in PF");
	$('#pfamttype').addClass('green-border');
	$('#studenttable').removeClass('green-border');
	$("#selcardbody").fadeIn("slow");
	return false;
	}
  else if(length === 'null' || length === '' || length===null || length == 0)
  {
  	$('#selcardbody').removeClass('green-border');
  alert("select proper employees into checkbox");
	$('#studenttable').addClass('green-border');
  return false;
  }
  
/*
 * else if(saltype==='null' || saltype===''||saltype===null) { alert("Select
 * proper Salary Type"); $('#studenttable').removeClass('green-border');
 * $('#saltype').addClass('green-border'); $("#saltype").fadeIn("slow"); }
 */

  else{
  	$('#studenttable').removeClass('green-border');
  	$('#studenttable').removeClass('green-border');
 
	   var dataString="empid="+empid+"&pfid="+pfid;
	  $.ajax({
     type:"POST",
      url:"AddEmpPfType",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
  }
}

// Employee Pf Details
$(document).ready(function(){
	  $("#pfemplist").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "emppfdetails.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// update employee pf details
$(document).ready(function(){
	$(".updatepfdetails").click(function(){
	var getemppfid=$(this).attr('id'); 
	
	let status="active";
	$.ajax({
	url:"emppfdetails.jsp?getemppfid="+getemppfid,
	type:"post",
	data:"getemppfid="+getemppfid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}

	});
	});
});

function updateemppf()
{
	let hemppfid=$(':hidden#uemppfid').val();
	let ustatus=$('#uselectstatus').val();
	
	if(ustatus === 'null' || ustatus === '' || ustatus === null)
	{
	$('#uselectstatus').addClass('green-border');
	  alert("Enter proper status");
	}
	else if(hemppfid === 'null' || hemppfid === '' || hemppfid === null)
		{
			$('#uselectstatus').removeClass('green-border');
			$('#hemppfid').removeClass('green-border');
			
		  alert("Refresh the whole page and try again");
	}
		else{
			
			$('#uselectstatus').removeClass('green-border');
			$('#hemppfid').removeClass('green-border');
			  dataString1="hemppfid="+hemppfid+"&ustatus="+ustatus;
			  $.ajax({
		       type:"POST",
		        url:"UpdateEmpPfType",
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

// employee quit form
function quitemployee(id)
 
{   
	if (confirm("Are you sure?, Do you want to quit this employee?")) {
		 let empid=id; 
		 // alert(empid);
		let status="inactive";
	$.ajax({
	url:"AddQuitemp",
	data:"uempidvalue="+empid+"&status="+status,
	type:"post",
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
});
}
return false;
}

// Quit Employee details form
$(document).ready(function(){
	let uempid=$("#uempidval").val();

	$("#quitempform").validate({
	rules:{
		
		reason:{
			required:true,
			maxlength:490
		}
		
	},
	messages: {
		
		reason:{
			required:"Enter Proper reason",
			maxlength:"You crossed Maximum length"
		}
		
			},
	 submitHandler: function(form) {
		 values = $(form).serialize();
         $.ajax({
                      url:"AddQuitemp?uempidvalue="+uempid,
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
         
         
	 }
});
	 }
});	
});	

// get quited employee details

$(document).ready(function(){
	  $("#quitempdetails").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let status='active';
  $.ajax({url: "quitemplist.jsp?status="+status, 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});
});

// update employee form
$(document).ready(function(){
	
	$(".quitemplist").click(function(){
		var empid=$(this).attr('id'); 
		let status="inactive";
	$.ajax({
	url:"quitemplist.jsp?status="+status+"&empidvalue1="+empid,
	type:"post",
	data:"empid="+empid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}

	});
	});
});

// Quit Employee details form
$(document).ready(function(){
	let uempid=$("#uempidval").val();

	$("#updatequitform").validate({
	rules:{
		
		reason:{
			required:true,
			maxlength:490
		}
		
	},
	messages: {
		
		reason:{
			required:"Enter Proper reason",
			maxlength:"You crossed Maximum length"
		}
		
			},
	 submitHandler: function(form) {
		 values = $(form).serialize();
         $.ajax({
                      url:"AddQuitemp?uempidvalue="+uempid,
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
               
	 }
});
	 }
});	
});	

// update quit Employee reason
$(document).ready(function(){
	let uempid=$("#uempidval").val();

	$("#updatequitempreson").validate({
	rules:{
		
		reason:{
			required:true,
			maxlength:490
		}
		
	},
	messages: {
		
		reason:{
			required:"Enter Proper reason",
			maxlength:"You crossed Maximum length"
		}
		
			},
	 submitHandler: function(form) {
		 values = $(form).serialize();
         $.ajax({
                      url:"UpdateQuitEmpDetails?uempidvalue="+uempid,
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
               
	 }
});
	 }
});	
});	

// delete quit employee
function delquitemp(id) {
    if(confirm("Are you sure?, Do you want to Re join this employee?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteQuitEmp",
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
// Employee Advance entry
$(document).ready(function(){
	  $("#advanceentry").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empadvance.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function advanceentry(empid)
{
	
let datevalue=$('#addatevalue').val();
let empidvalue=empid;
$('#empohoto').remove();
$('.empohoto').remove();
$('#empdoj').remove();
$('.empdoj').remove();

$('#carfor').remove();
$('.carfor').remove();

$('#empdep').remove();
$('.empdep').remove();

$('#totkg').remove();
$('.totakg').remove();

$('#emppresal').remove();
$('.emppresal').remove();

$('#empadhistory').find('tr').remove();

if(datevalue==='null' || datevalue===''||datevalue===null)
{
alert("Select proper date");
$('#addatevalue').addClass('green-border');
	$("#addatevalue").fadeIn("slow");
	return false;
}

else if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#addatevalue').removeClass('green-border');
	$('#adempidvalue').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#adempidvalue').removeClass('green-border');
		$('#addatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	  $('#empdoj').append('No Records')
       	  $('#empdep').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
              $('#valueget').after('<div class="form-group p-0 empdoj"><label for="empdoj">Date of Join</label><input type="text" class="form-control" id="empdoj" name="empdoj" disabled="disabled" title="Date of join" value="'+element.qeukgempdoj+'"></div>')
              $('#empdoj').after('<div class="form-group p-0 empdep"><label for="empdep">Department</label><input type="text" class="form-control" id="empdep" name="empdep" disabled="disabled" title="Employee Department" value="'+element.qeukgempdep+'"></div>')
              
             
              $('#totkg').after('<div class="form-group p-0 emppresal"><label for="emppresal">Previous month salary</label><input type="text" class="form-control" id="emppresal" name="emppresal" disabled="disabled" title="Employee Previous month salary" value="Not Calculated"></div>')
              $('#emppresal').after('<div class="form-group p-0 emppread"><label for="emppread">Previous month Advance</label><input type="text" class="form-control" id="emppresal" name="emppresal" disabled="disabled" title="Employee Previous month salary" value="Not Calculated"></div>')
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetEmpAdvanceHistory?empid="+empidvalue+"&datevalue="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#empadhistory').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
           $('#empadhistory').append('<tr><td>'+count+'</td><td>'+element.adempamt+'</td><td>'+element.adempamtdate+'</td></tr>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empadhistory').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
              	               }
          });
	// this is for total advance
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetSumofAdCurMnt?empid="+empidvalue+"&gdatevalue="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#totad').append('No records');
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
              $('#empdep').after('<div class="form-group p-0 totad"><label for="totad">Total Advance</label><input type="text" class="form-control" id="totad" name="totad" disabled="disabled" title="Employee Total Advance" value="'+element.ademptotamt+'"></div>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#totad').append('<b>error</b>')
              	               }
          });
	
	// this is for total KG
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetSumofKGCurMnt?empid="+empidvalue+"&kgdatevalue="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#totkg').append('No records');
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
              $('#totad').after('<div class="form-group p-0 totkg"><label for="totkg">Total KG (Without Minus)</label><input type="text" class="form-control" id="totkg" name="totkg" disabled="disabled" title="Employee Total KG" value="'+element.kgempsumkg+'"></div>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#totkg').append('<b>error</b>')
              	               }
          });
	
	// this is Carry forward
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetSumofThismonCarryFor?empid="+empidvalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#totkg').append('No records');
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
              $('#totkg').after('<div class="form-group p-0 carfor"><label for="carfor">Carry Forward(Only New Value)</label><input type="text" class="form-control" id="carfor" name="carfor" disabled="disabled" title="Employee Carried forward amount. It is based on current value only" value="'+element.amtreduccarfor+'"></div>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#totkg').append('<b>error</b>')
              	               }
          });
	
	}
	
		
}

function addempadvance()
{
	let datevalue=$('#addatevalue').val();
	let empid=$('#kgemplist').val();
	alert(empid);
	let advance=$('#advance').val();
	
	if(datevalue==='null' || datevalue===''||datevalue===null)
	  {
	  alert("Select proper date");
	  $('#addatevalue').addClass('green-border');
		$("#addatevalue").fadeIn("slow");
		return false;
	  }
	else if(empid==='null' || empid===''||empid===null||empid===0)
	  {
	  alert("Select proper employee");
	  $('#addatevalue').removeClass('green-border');
	  $('#kgemplist').addClass('green-border');
		$("#kgemplist").fadeIn("slow");
		return false;
	  }
	else if(advance==='null' || advance===''||advance===null)
		{
		 alert("Enter proper Advance Amount");
		  $('#kgemplist').removeClass('green-border');
		  $('#addatevalue').removeClass('green-border');
		  $('#advance').addClass('green-border');
			$("#kgvalue").fadeIn("slow");
			return false;
		}
	else
		{
		$('#kgemplist').removeClass('green-border');
		  $('#addatevalue').removeClass('green-border');
	  	$('#advance').removeClass('green-border');
		   var dataString="empid="+empid+"&advance="+advance+"&datevalue="+datevalue;
		  $.ajax({
	     type:"POST",
	      url:"AddEmpAdvance",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		}
}

function adddateempadvance()
{
	let datevalue=$('#addatevalue').val();
	let empid=$('#adempidvalue').val();
	let advance=$('#advance').val();
	let depid=$('#depname').val();
	
	if(datevalue==='null' || datevalue===''||datevalue===null)
	  {
	  alert("Select proper date");
	  $('#addatevalue').addClass('green-border');
		$("#addatevalue").fadeIn("slow");
		return false;
	  }
	
	else if(depid==='null' || depid===''||depid===null||depid===0)
	  {
	  alert("Select proper Department");
	  $('#depname').addClass('green-border');
	  $('#addatevalue').removeClass('green-border');
	  $('#adempidvalue').removeClass('green-border');
	  
		return false;
	  }
	
	else if(empid==='null' || empid===''||empid===null||empid===0)
	  {
	  alert("Select proper employee");
	  $('#addatevalue').removeClass('green-border');
	  $('#adempidvalue').addClass('green-border');
		$("#adempidvalue").fadeIn("slow");
		  $('#depname').removeClass('green-border');
		return false;
	  }
	else if(advance==='null' || advance===''||advance===null)
		{
		 alert("Enter proper Advance Amount");
		  $('#kgemplist').removeClass('green-border');
		  $('#depname').removeClass('green-border');
		  $('#addatevalue').removeClass('green-border');
		  $('#advance').addClass('green-border');
			$("#kgvalue").fadeIn("slow");
			return false;
		}
	else
		{
		  $('#depname').removeClass('green-border');
		$('#kgemplist').removeClass('green-border');
		  $('#addatevalue').removeClass('green-border');
	  	$('#advance').removeClass('green-border');
	    var dataString="empid="+empid+"&advance="+advance+"&datevalue="+datevalue+"&depid="+depid;
		  $.ajax({
	     type:"POST",
	      url:"AddEmpAdvance",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		}
}

// return kg entry
$(document).ready(function(){
	  $("#retkgentry").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "returnkgentry.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});


function empliwitotkg(empid)
{
let datevalue=$('#datevalue').val();
let empidvalue=empid;
let kgvalue=$('#kgvalue').val();

$('#machinecode').val('');
$('#hiddenmid').val('');


$('#empohoto').remove();
$('.empohoto').remove();	
$('#oldkg').remove();
$('.oldkg').remove();
$('#oldkg, .oldkg').find('label').remove();

	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue,kgvalue:kgvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records');
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	
	$.ajax({
	     method: "GET",
             url: "GetEmpMonWiKGInfo",
             data:{empidvalue:empidvalue,datevalue:datevalue},
             dataType: 'json',
             success : function(json) {
              var info1=json.data;
              if(info1 == 0)
      	   {
      	  $('#oldkg').append('No records')
      	   }
         else
      	   {
             $.each(info1, function(index, element) {
             var info = element.jsonString;
             $.each(info1, function(index, element) {
             });

             $('#kgemplist').after('<div class="form-group p-0 oldkg"><label for="oldkg" class="oldkg">Total KG Value</label><input type="text" class="form-control" id="oldkg" name="oldkg" disabled="disabled" title="This month Total kg value" value="'+element.empmontotkg+'"></div>')
            
            });
      	   }
             },
             async: false,
             global: false,
             error: function () {
             	$('#oldkg').append('error')
             	               }
         });
	
	$.ajax({
	     method: "GET",
           url: "GetEmployeeMachineInfo",
           data:{empidvalue:empidvalue},
           dataType: 'json',
           success : function(json) {
            var info1=json.data;
            if(info1 == 0)
    	   {
           		$('#machinecode').val('Not Allotted');
                 	$('#hiddenmid').val('');
                 	//$('#totalkg').val('Not Allotted');
    	
    	   }
       else
    	   {
           $.each(info1, function(index, element) {
           var info = element.jsonString;
           $.each(info1, function(index, element) {
           });

           $('#machinecode').val(element.maempmachinecode);
           $('#hiddenmid').val(element.maempmachinemid);
           //$('#totalkg').val(element.maempmachinetotalkg);
          });
    	   }
           },
           async: false,
           global: false,
           error: function () {
           	$('#machinecode').val('error');
           	$('#hiddenmid').val('error');
           	// $('#totalkg').val('error');
           	               }
       });	
	
	}

function addreturnkg()
{
	let datevalue=$('#datevalue').val();
	let empid=$('#kgemplist').val();
	let kgvalue=$('#kgvalue').val();
	let mid=$('#hiddenmid').val();
	let oldkg=$('#oldkg').val();
	if(datevalue==='null' || datevalue===''||datevalue===null)
	  {
	  alert("Choose proper date value");
	  $('#datevalue').addClass('green-border');
		$("#datevalue").fadeIn("slow");
		return false;
	  }
	else if(empid==='null' || empid===''||empid===null|| empid===0)
		{
		 alert("Select proper employee");
		  $('#datevalue').removeClass('green-border');
		  $('#empid').addClass('green-border');
			$("#empid").fadeIn("slow");
			return false;
		}
	else if(kgvalue==='null' || kgvalue===''||kgvalue===null)
	{
	 alert("Enter proper KG value");
	  $('#datevalue').removeClass('green-border');
	  $('#empid').removeClass('green-border');
	  $('#kgvalue').addClass('green-border');
		$("#kgvalue").fadeIn("slow");
		return false;
	}
	
	else if(mid==='null' || mid===''||mid===null||mid===0)
	{
	 alert("Allot machine or Refresh the page and try again");
	  $('#datevalue').removeClass('green-border');
	  $('#empid').removeClass('green-border');
	  $('#kgvalue').removeClass('green-border');
	  $('#machinecode').addClass('green-border');
		$("#kgvalue").fadeIn("slow");
		return false;
	}
	
	else
		{
		$('#datevalue').removeClass('green-border');
	  	$('#empid').removeClass('green-border');
	  	$('#kgvalue').removeClass('green-border');
		   var dataString="datevalue="+datevalue+"&empid="+empid+"&kgvalue="+kgvalue+"&mid="+mid+"&oldkg="+oldkg;
		  $.ajax({
	     type:"POST",
	      url:"AddReturnKGEntry",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		}
}

// update return kg entry
$(document).ready(function(){
	  $("#upkgentry").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"updateredkgentry.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// date range machine operator kg info report
$(document).ready(function(){
	  $("#daterangekgreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "daterangekgreport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});  
	/*
	 * //table view of classbaspayfeehistoryreport page
	 * $(document).ready(function() {
	 * $('#viewclbasstupayhis').unbind("click").click(function (){ let
	 * attgetsid=$('#bfstusession').val(); let
	 * attgetcid=$('#bfclassname').val(); let
	 * sessiongetname=$("#bfstusession>option:selected").text(); let
	 * classgetname=$("#bfclassname>option:selected").text(); let
	 * dategetone=$('#atdateone').val(); let dategettwo=$('#atdatetwo').val();
	 * $.ajax({ type:"POST", url:"classbaspayfeehistoryreport.jsp", async:
	 * false, data:
	 * "attgetsid="+attgetsid+"&attgetcid="+attgetcid+"&sessiongetname="+sessiongetname+"&classgetname="+classgetname+"&dategetone="+dategetone+"&dategettwo="+dategettwo,
	 * success: function(data){ $('.content-wrapper').html(data); } }); return
	 * true; }); }); });
	 */

// table view of get range based info page
function getdaterangeinfo()
{
$(document).ready(function() {
	       let dategetone=$('#atdateone').val();
	       let dategettwo=$('#atdatetwo').val();
					$.ajax({
						        type:"POST",
						        url:"daterangekgreport.jsp",
						        async: false,
						        data: "dategetone="+dategetone+"&dategettwo="+dategettwo,
						        success: function(data){
						        $('.content-wrapper').html(data);
						   }
						 });
						return true;
		         });
}

// get return kg info
function returnkginfo(empid)
{
let empidvalue=empid;
let datevalue=$('#udatevalue').val();
$('#empohoto').remove();
$('.empohoto').remove();
$('#machinecode').val('');
$('#hiddenmid').val('');
$('#retkginfo').remove();
$('.retkginfo').remove();

$('#rkid').remove();
$('.rkid').remove();

if(datevalue === 'null' || datevalue === '' || datevalue === null)
{
$('#udatevalue').addClass('green-border');
  alert("Select proper date");
}

else if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#udatevalue').removeClass('green-border');
	$('#kgemplist').addClass('green-border');
	
	  alert("Select proper employee");
}
	
	else{
		$('#udatevalue').removeClass('green-border');
		$('#kgemplist').removeClass('green-border');

		
	$.ajax({
	     method: "GET",
              url: "GetEmpRetKGInfo",
              data:{empidvalue:empidvalue,redatevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	  $('#retkginfo').append('No Records')
       	  $('#rkid').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.rekgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
            /*
			 * $('#valueget').after('<div class="form-group p-0 empdoj"><label
			 * for="empdoj">Date of Join</label><input type="text"
			 * class="form-control" id="empdoj" name="empdoj"
			 * disabled="disabled" title="Date of join"
			 * value="'+element.qeukgempdoj+'"></div>') $('#empdoj').after('<div
			 * class="form-group p-0 empdep"><label for="empdep">Department</label><input
			 * type="text" class="form-control" id="empdep" name="empdep"
			 * disabled="disabled" title="Employee Department"
			 * value="'+element.qeukgempdep+'"></div>')
			 */
             
              $('#kgemplist').after('<div class="form-group p-0 retkginfo"><label for="retkginfo">Old Return KG info</label><input type="text" class="form-control" id="retkginfo" name="retkginfo" readonly title="Employee this month Return KG info" value="'+element.rekginfo+'"></div>')
              $('#retkginfo').after('<div class="form-group p-0 rkid"><input type="hidden" class="form-control" id="rkid" name="rkid" value="'+element.rekgid+'"></div>')
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	
	$.ajax({
	     method: "GET",
          url: "GetEmployeeMachineInfo",
          data:{empidvalue:empidvalue},
          dataType: 'json',
          success : function(json) {
           var info1=json.data;
           if(info1 == 0)
   	   {
          		$('#machinecode').val('Not Allotted');
                	$('#hiddenmid').val('');
                	//$('#totalkg').val('Not Allotted');
   	
   	   }
      else
   	   {
          $.each(info1, function(index, element) {
          var info = element.jsonString;
          $.each(info1, function(index, element) {
          });

          $('#machinecode').val(element.maempmachinecode);
          $('#hiddenmid').val(element.maempmachinemid);
          //$('#totalkg').val(element.maempmachinetotalkg);
         });
   	   }
          },
          async: false,
          global: false,
          error: function () {
          	$('#machinecode').val('error');
          	$('#hiddenmid').val('error');
          	// $('#totalkg').val('error');
          	               }
      });	
	}
}

// update reduced KG
function updateredkgentry()
{
	let curkgvalue=$('#newkg').val();
	let retkgid=$(':hidden#rkid').val();
	let empname=$('#kgemplist').val;
	let mid=$('#hiddenmid').val();
	let retkginfo=$('#retkginfo').val();
	if(empname === 'null' || empname === '' || empname === null || empname===0)
	{
			
	$('#kgemplist').addClass('green-border');
	  alert("Select Proper Employee");
}
	
	else if(curkgvalue === 'null' || curkgvalue === '' || curkgvalue === null)
	{
		$('#kgemplist').removeClass('green-border');
	$('#newkg').addClass('green-border');
	  alert("Enter Correct KG value");
}
		
		else if(retkgid === 'null' || retkgid === '' || retkgid === null)
			{
			$('#kgemplist').removeClass('green-border');
			$('#newkg').removeClass('green-border');
	  alert("Refresh the page and try again");
			}
		else if(mid === 'null' || mid === '' || mid === null)
		{
		$('#kgemplist').removeClass('green-border');
		$('#newkg').removeClass('green-border');
		$('#machinecode').addClass('green-border');
  alert("Refresh the page and try again (or) allot the machine");
		}
		
		else{
			
			  dataString1="retkgid="+retkgid+"&curkgvalue="+curkgvalue+"&mid="+mid+"&retkginfo="+retkginfo;
			  $.ajax({
		       type:"POST",
		        url:"UpdateReturnKGEntry",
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

// get current month return kg list
function retkglist()
{
$(document).ready(function() {
  	/* $('#viewclbasstupayhis').unbind("click").click(function (){ */

  		let udatevalue=$('#udatevalue').val();
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  					$.ajax({
  						        type:"POST",
  						        url:"updateredkgentry.jsp",
  						        async: false,
  						        data: "udatevaluer="+udatevalue,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  						return true;
  			}     
  			});
  /* }); */
}

// update emp advance
$(document).ready(function(){
	  $("#empadhis").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "updateempadvance.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}
});
});
});

// get date based advance list
function getempadvance()
{
	let udatevalue=$('#udatevalue').val();
		let empidvalue=$('#adempidvalue').val();
		

  	/* $('#viewclbasstupayhis').unbind("click").click(function (){ */

  		
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		else if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
  		{
  			$('#udatevalue').removeClass('green-border');
  		$('#adempidvalue').addClass('green-border');
  		  alert("Select proper employee");
  				}
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  			$('#adempidvalue').removeClass('green-border');
  			dataString="udatevaluer="+udatevalue+"&empidvalue="+empidvalue;
  					$.ajax({
  						        type:"POST",
  						        url:"updateempadvance.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}
// update Employee Advance Details
$(document).ready(function(){
	$(".updateempad").click(function(){
	var adid=$(this).attr('id'); 
	$.ajax({
	url:"updateempadvance.jsp?getadid="+adid,
	type:"post",
	data:"getadid="+adid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// update EMP advance Details
function updateempaddet()
{
	let adid=$(':hidden#hiadidval').val();
	let newad=$('#newad').val();
	
	
		if(newad === 'null' || newad === '' || newad === null)
		{
				
		$('#newad').addClass('green-border');
		  alert("Enter New advance Details");
	}
		else if(adid === 'null' || adid === '' || adid === null)
		{
		$('#newad').removeClass('green-border');
		  alert("Refresh the page");
		}
			
		else{
			$('#newad').removeClass('green-border');
			
			  dataString1="adid="+adid+"&newad="+newad;
			  $.ajax({
		       type:"POST",
		        url:"UpdateEmpAdvanceDetails",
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

// set price per kg
$(document).ready(function(){
	  $("#fixprice").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "priceperkgfixing.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// add KG amount
function addkgamount()
{
	let kgamt=$('#kgamt').val();
	let fixingdate=$('#fixingdate').val();
	if(kgamt === 'null' || kgamt === '' || kgamt === null)
	{
		$('#kgamt').addClass('green-border');
		alert("Enter KG Amount");
	}
		else if(fixingdate === 'null' || fixingdate === '' || fixingdate === null)
		{
				$('#kgamt').removeClass('green-border');
				$('#fixingdate').addClass('green-border');
				alert("Enter Fixing Date");
		}
		else{
			$('#kgamt').removeClass('green-border');
			$('#fixingdate').removeClass('green-border');
			dataString1="kgamt="+kgamt+"&fixingdate="+fixingdate;
			  $.ajax({
		      type:"POST",
		      url:"AddPricePerKG",
		      async: false,
		      data: dataString1,
		          success: function(data){
		        $('.content-wrapper').html(data);
		   }
		 });
		}
}

// update kg price details
$(document).ready(function(){
	
	$(".editkgamtsta").click(function(){
		/* $("#updatekgamt-modal").modal("show") */
	var kgpriid=$(this).attr('id'); 
		
	$.ajax({
	url:"priceperkgfixing.jsp?getkgpriid="+kgpriid,
	type:"post",
	data:"getkgpriid="+kgpriid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// update pf amount
function updatekgamount()
{
	let kgpriid=$(':hidden#upkgpriid').val();
	let status=$('#uselectstatus').val();
	if(status === 'null' || status === '' || status === null)
	{
		$('#uselectstatus').addClass('green-border');
		alert("Select proper amount status");
	}
	else
	{
		$('#uselectstatus').removeClass('green-border');
		dataString1="kgstatus="+status+"&kgpriid="+kgpriid;
		  $.ajax({
	      type:"POST",
	      url:"UpdatePricePerKG",
	      async: false,
	      data: dataString1,
	          success: function(data){
	        	$('.content-wrapper').html(data);
	   }
	 });
	}
}

// Delete pf amount
function deletekgamt(id) {

    if (confirm("Are you sure?, Do you want to delete this amount?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeletePricePerKG",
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
// LAMO salary fix
$(document).ready(function(){
	  $("#fixsalary").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "moempsalfix.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function salarycalculated(empid)
{
	let datevalue=$('#udatevalue').val();
let empidvalue=empid;
$('#amttoadd').remove();
$('.amttoadd').remove();

$('#empohoto').remove();
$('.empohoto').remove();
$('#empdoj').remove();
$('.empdoj').remove();

$('#empdep').remove();
$('.empdep').remove();

$('#totkg').remove();
$('.totakg').remove();

$('#emppresal').remove();
$('.emppresal').remove();

$('#totday').remove();
$('.totday').remove();

$('#totalkg').remove();
$('.totalkg').remove();

$('#retkg').remove();
$('.retkg').remove();

$('#finkg').remove();
$('.finkg').remove();

$('#perkg').remove();
$('.perkg').remove();

$('#subtot').remove();
$('.subtot').remove();

$('#holdsalamt').remove();
$('.holdsalamt').remove();

$('#pfamt').remove();
$('.pfamt').remove();

$('#insamt').remove();
$('.insamt').remove();

$('#totadcount').remove();
$('.totadcount').remove();

$('#totadamt').remove();
$('.totadamt').remove();

$('#amttored').remove();
$('.amttored').remove();

$('#mcode').val('');

$('#paysal').remove();
$('.paysal').remove();

$('#precarfor').remove();
$('.precarfor').remove();

$('#topaysal').remove();
$('.topaysal').remove();

$('#finsal').remove();
$('.finsal').remove();

$('#empadhistory').find('tr').remove();
$('#empsparedetails').find('tr').remove();
$('#empsecsparedetails').find('tr').remove();
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#sakgemplist').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#sakgemplist').removeClass('green-border');
		
	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	  $('#empdoj').append('No Records')
       	  $('#empdep').append('No Records')
       	   }
          else
       	   	{
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
              $('#valueget').after('<div class="form-group p-0 empdoj"><label for="empdoj">Date of Join</label><input type="text" class="form-control" id="empdoj" name="empdoj" disabled="disabled" title="Date of join" value="'+element.qeukgempdoj+'"></div>')
              $('#empdoj').after('<div class="form-group p-0 empdep"><label for="empdep">Department</label><input type="text" class="form-control" id="empdep" name="empdep" disabled="disabled" title="Employee Department" value="'+element.qeukgempdep+'"></div>')
              $('#limitcorss').after('<div class="form-group p-0 amttoadd"><label for="amttoadd">Salary(Limit Cross Employee - Amount to add)</label><input type="text" class="form-control" id="amttoadd" name="amttoadd" title="How much amount you need to pay for Limit cross employee" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="addlimitcrossempsal(this.value)" autocomlete="off" value=""></div>')
                    });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	
	// this is for total advance
	// will set controller for salary fixing
	$.ajax({
		
	     type: "GET",
              url: "GetEmpSalaryFixDetails?empidforsal="+empidvalue+"&datevalueforsal="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#totad').append('No records');
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
              $('#prow').after('<div class="row" id="firstrow"><div class="col-sm-6"><div class="form-group p-0 totday"><label for="totday">Total Days</label><input type="text" class="form-control" id="totday" name="totday" disabled="disabled" title="Total days for getting stick" value="'+element.esftotday+'"></div></div><div class="col-sm-6">  <div class="form-group p-0 totadcount"><label for="totadcount">Total Advance Count</label><input type="text" class="form-control" id="totadcount" name="totadcount" disabled="disabled" title="Employee Total Advance Count" value="'+element.esftotadcount+'"></div></div></div>')
              $('#firstrow').after('<div class="row" id="secondrow"><div class="col-sm-6"><div class="form-group p-0 totalkg"><label for="totalkg">Total KG (without minus)</label><input type="text" class="form-control" id="totalkg" name="totalkg" disabled="disabled" title="Sum of Total KG (for getting stick)" value="'+element.esftotkg+'"></div> </div>  <div class="col-sm-6"><div class="form-group p-0 totadamt"><label for="totadamt">Total Advance Amount</label><input type="text" class="form-control" id="totadamt" name="totadamt" disabled="disabled" title="Employee Total Advance Amount" style="color:#0000FF;font-size:30px;font-weight:bold; " value="'+element.esftotadamt+'"></div></div></div>')
              $('#secondrow').after('<div class="row" id="thirdrow"><div class="col-sm-6"><div class="form-group p-0 retkg"><label for="retkg">Return KG (minus)</label><input type="text" class="form-control" id="retkg" name="retkg" disabled="disabled" title="Return KG (return stick)" value="'+element.esfretkg+'"></div> </div> <div class="col-sm-6">   <div class="form-group p-0 precarfor"><label for="precarfor">Last Month Carry Forward Amt.</label><input type="text" class="form-control" id="precarfor" name="precarfor" disabled="disabled" title="Upto previous month Carried forward Amount" style="color:#0000FF;font-size:30px;font-weight:bold; " value="'+element.esfamttocarry+'"></div></div></div>')
              $('#thirdrow').after('<div class="row" id="fourthrow"><div class="col-sm-6"><div class="form-group p-0 finkg"><label for="finkg">Final KG (with minus)</label><input type="text" class="form-control" id="finkg" name="finkg" readonly title="Final KG (with stick)" style="color:#0000FF;font-size:30px;font-weight:bold; " value="'+element.esffikg+'"></div>  </div>  <div class="col-sm-6"> <div class="form-group p-0 pfamt"><label for="pfamt">EPF Amount (Rs.)</label><input type="text" class="form-control" id="pfamt" name="pfamt" disabled="disabled" title="Employee PF Amount" value="'+element.esfpfamt+'"></div></div></div>')
              $('#fourthrow').after('<div class="row" id="5throw"><div class="col-sm-6"><div class="form-group p-0 perkg"><label for="perkg">Amount Per KG</label><input type="text" class="form-control" id="perkg" name="perkg" disabled="disabled" title="Per KG" value=" '+element.esfkgamt+'"></div>  </div>  <div class="col-sm-6"> <div class="form-group p-0 insamt"><label for="insamt">Insurance Amount (Rs.)</label><input type="text" class="form-control" id="insamt" name="insamt" disabled="disabled" title="Employee Insurance Amount" value="'+element.esfinsamt+'"></div></div></div>')
              $('#5throw').after('<div class="row" id="6throw"><div class="col-sm-6"><div class="form-group p-0 subtot"><label for="subtot">Sub Total Amount (Rs.)</label><input type="text" class="form-control" id="subtot" name="subtot" disabled="disabled" title="Sub Total Amount (Final kg * Per KG Amount)" value="'+element.esfsubtot1+'"></div> </div> <div class="col-sm-6"> <div class="form-group p-0 amttored"><label for="amttored">Amount to Reduced</label><input type="text" class="form-control" id="amttored" name="amttored" disabled="disabled" title="Amount need to reduced= total advance amount+pfamount" value="'+element.esfamttored+'"></div></div></div>')
              // $('#subtot').after('<div class="form-group p-0 pfamt"><label
				// for="pfamt">EPF Amount (Rs.)</label><input type="text"
				// class="form-control" id="pfamt" name="pfamt"
				// disabled="disabled" title="Employee PF Amount"
				// value="'+element.esfpfamt+'"></div>')
             
              // amount to be reduced <div class="col-sm-6"> <div
				// class="form-group p-0 amttored"><label for="amttored">Amount
				// to Reduced</label><input type="text" class="form-control"
				// id="amttored" name="amttored" disabled="disabled"
				// title="Amount need to reduced= total advance amount+pfamount"
				// value="'+element.esfamttored+'"></div>
              // $('#pfamt').after('<div class="form-group p-0
				// totadcount"><label for="totadcount">Total Advance
				// Count</label><input type="text" class="form-control"
				// id="totadcount" name="totadcount" disabled="disabled"
				// title="Employee Total Advance Count"
				// value="'+element.esftotadcount+'"></div>')
           // $('#totadcount').after('<div class="form-group p-0
			// totadamt"><label for="totadamt">Total Advance
			// Amount</label><input type="text" class="form-control"
			// id="totadamt" name="totadamt" disabled="disabled" title="Employee
			// Total Advance Amount" value="'+element.esftotadamt+'"></div>')
             // $('#totadamt').after('<div class="form-group p-0
				// precarfor"><label for="precarfor">Preious Month Carry
				// Forwarded Amount</label><input type="text"
				// class="form-control" id="precarfor" name="precarfor"
				// disabled="disabled" title="Upto previous month Carried
				// forward Amount" value="'+element.esfamttocarry+'"></div>')
             // $('#precarfor').after('<div class="form-group p-0
				// amttored"><label for="amttored">Amount to
				// Reduced</label><input type="text" class="form-control"
				// id="amttored" name="amttored" disabled="disabled"
				// title="Amount need to reduced= total advance amount+pfamount"
				// value="'+element.esfamttored+'"></div>')
              $('#6throw').after('<div class="form-group p-0 finsal"><label for="finsal">Final Amount</label><input type="text" class="form-control" id="finsal" name="finsal" disabled="disabled" title="Employee Final Salary" value="'+element.esffinalsal+'"></div>')
              $('#finsal').after('<div class="form-group p-0 holdsalamt"><label for="holdsalamt">Previous Month Hold Salary Amount</label><input type="text" class="form-control" id="holdsalamt" name="holdsalamt" disabled="disabled" title="Employee Previous month hold Salary" style="color:#0000FF;font-size:30px;font-weight:bold; " value="'+element.esfholdsalamt+'"></div>')
              $('#holdsalamt').after('<div class="form-group p-0 paysal"><label for="paysal">Salary</label><input type="text" style="color:green;font-size:20px;" class="form-control" id="paysal" name="finsal" disabled="disabled" title="Employee Final Salary" value="'+element.esffinalpaysal+'"></div>')
              $('#paysal').after('<div class="form-group p-0 carryfor"><label for="carryfor">Carry Forward(to Next Month)</label><input type="text" class="form-control" id="carryfor" name="carryfor" title="How much amount you need carry forward to next month" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="getgrandtotalsalary(this.value)" autocomlete="off" value=""></div>')
             
              
              
              /* font-weight:bold; */
              count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#totad').append('<b>error</b>')
              	               }
          });
	
	$.ajax({
		// changeable value empid based spare list
	     type: "GET",
              url: "GetEmpSpareDetails?empid="+empidvalue+"&datevalue="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#empsparedetails').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
           $('#empsparedetails').append('<tr><td>'+count+'</td><td>'+element.spdatevalue+'</td><td>'+element.spitemname+'</td><td>'+element.splimit+'</td></tr>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empsparedetails').append('<tr><td>ERROR</td><td>ERROR</td><td>ERROR</td><td>ERROR</td></tr>')
              	               }
          });
	
	$.ajax({
		// changeable value empid based spare list
	     type: "GET",
              url: "GetEmpSecondarySpareDetails?empid="+empidvalue+"&datevalue="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#empsecsparedetails').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
       	   }
          else
       	   {
                let count1=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              console.log(info);
              $.each(info1, function(index, element) {
              });
           
           $('#empsecsparedetails').append('<tr><td>'+count1+'</td><td>'+element.spsdatevalue+'</td><td>'+element.spsitemname+'</td><td>'+element.spslimit+'</td></tr>')
           count1++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empsecsparedetails').append('<tr><td>ERROR</td><td>ERROR</td><td>ERROR</td><td>ERROR</td></tr>')
              	               }
          });
	
	$.ajax({
		// changeable value empid based spare list
	     type: "GET",
              url: "GetMachineCodeDetailsFromMO?empid="+empidvalue+"&datevalue="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#mcode').val('No Records');
       	   }
          else
       	   {
               // let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
           $('#mcode').val(element.spsmachinecode);
          // count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
            	  $('#mcode').val('ERROR');
              	               }
          });
	
	}
}

function getgrandtotalsalary(grandtotal)
{
	let salaryget=$('#paysal').val();
let amounttored=$('#amttored').val();
	
	let salary=parseInt(salaryget);
	let amttored=parseInt(amounttored);
	
	let grandtotalsalary=parseInt(grandtotal);
	let difference=parseInt(amttored-grandtotalsalary);
	let finalsalary=grandtotalsalary+salary;
	
	$('#grdsal').remove();
	$('.grdsal').remove();
	
	$('#amttoadd').remove();
	$('.amttoadd').remove();
	
	$('#paysalbal').remove();
	$('.paysalbal').remove();
	
	$('.grdsal').remove();
	$('#grdsal').find('input').remove();
	$('#grdsal, .grdsal').find('label').remove();
	$("input[name='grdsal']").remove();

	$('.paysalbal').remove();
	$('#paysalbal').find('input').remove();
	$('#paysalbal, .paysalbal').find('label').remove();
	$("input[name='paysalbal']").remove();
	
if(amttored == grandtotalsalary)
	{
	$('#amttored').removeClass('green-border');
	$('#carryfor').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary</label><input type="text" class="form-control" style="color:red;font-size:30px;font-weight:bold;" id="grdsal" name="grdsal" disabled="disabled" value="'+finalsalary+'"/></div>');
	/*
	 * $('#grdsal').after('<div class="form-group p-0 topaysal"><label
	 * for="topaysal">Paying Salary</label><input type="text"
	 * class="form-control" id="topaysal" name="topaysal" title="How much amount
	 * you need to pay" onkeypress="return event.charCode >= 48 &&
	 * event.charCode <= 57" onkeyup="getpayingsalstanow(this.value)" value=""></div>')
	 */
	}
else if(amttored > grandtotalsalary)
	{
	$('#amttored').removeClass('green-border');
	$('#carryfor').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary</label><input type="text" class="form-control" style="color:red;font-size:30px;font-weight:bold;" id="grdsal" name="grdsal" disabled="disabled" value="'+finalsalary+'"/></div>');
	/*
	 * $('#grdsal').after('<div class="form-group p-0 topaysal"><label
	 * for="topaysal">Paying Salary</label><input type="text"
	 * class="form-control" id="topaysal" name="topaysal" title="How much amount
	 * you need to pay" onkeypress="return event.charCode >= 48 &&
	 * event.charCode <= 57" onkeyup="getpayingsalstanow(this.value)" value=""></div>')
	 */
	}
else/* (grandtotalsalary > salary) */
	{
	alert("Check your amount differnce");
	$('#amttored').addClass('green-border');
	$('#carryfor').remove();
	$('.carryfor').remove();
	$('#paysal').after('<div class="form-group p-0 carryfor"><label for="carryfor">Carry Forward(to Next Month)</label><input type="text" class="form-control" id="carryfor" name="carryfor" title="How much amount you need carry forward to next month" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="getgrandtotalsalary(this.value)" autocomlete="off" value=""></div>')
	
	}
/*
 * else { alert("check your amount"); $('#amttored').addClass('green-border');
 * $('#carryfor').remove(); $('.carryfor').remove(); $('#paysal').after('<div
 * class="form-group p-0 carryfor"><label for="carryfor">Carry Forward(to Next
 * Month)</label><input type="text" class="form-control" id="carryfor"
 * name="carryfor" title="How much amount you need carry forward to next month"
 * onkeypress="return event.charCode >= 48 && event.charCode <= 57"
 * onkeyup="getgrandtotalsalary(this.value)" autocomlete="off" value=""></div>') }
 */
}

// get advance details
$(document).ready(function(){
	  $("#empadhisdetail").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empadvancehistory.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}
});
});
});

// get date based advance list
function getadvancedetails()
{
	let udatevalue=$('#udatevalue').val();
	let depname=$("#depname option:selected").text();
	let depid=$('#depname').val();
	
	

	var fields = depname.split('-->');

	var name = fields[0];
	var departmentname = fields[1];
	
	
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		else if(depid === 'null' || depid === '' || depid === null || depid===0)
  			{
  	  		$('#udatevalue').removeClass('green-border');
  	  		$('#depname').addClass('green-border');
    		  alert("Select proper Department");
  			}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue+"&deptidvalue="+depid+"&depname="+departmentname;
  					$.ajax({
  						        type:"POST",
  						        url:"empadvancehistory.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					
  					$.ajax({
  					
  					// changeable value GetStuPayHisSidCid
  						     type: "GET",
  					              url: "GetAllEmpAdandCarryForHis?udatevaluer="+udatevalue+"&deptidvalue="+depid,
  					              dataType: 'json',
  					              success : function(json) {
  					                var info1=json.data;
  					                if(info1 == 0)
  					       	   {
  					       	  $('#allempadhistory').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
  					       	   }
  					          else
  					       	   {
  					                let count=1;
  					                $.each(info1, function(index, element) {
  					              var info = element.jsonString;
  					              $.each(info1, function(index, element) {
  					              });
  					        	
  					           $('#allempadhistory').append('<tr><td>'+count+'</td><td>'+element.empahempcode+'</td><td>'+element.empahempname+'</td><td>'+element.empahcount+'</td><td>'+element.empahtotadamt+'</td><td>'+element.empahcaryfor+'</td></tr>')
  					           count++;
  					             });
  					       	   }
  					              },
  					              async: false,
  					              global: false,
  					              error: function () {
  					              	$('#allempadhistory').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
  					              	               }
  					          });
  					}     
}
function addlimitcrossempsal(paynow)
{
	let subtotal=$('#subtot').val();
	
	let subtotalvalue=parseInt(subtotal);
	let paynoval=parseInt(paynow);
	
	let difference=parseInt(subtotalvalue-paynoval);
	
	let oldsal=$('#paysal').val();
	
	let oldsalval=parseInt(oldsal);
	let resultx =  Math.abs(oldsalval);
	
	let finalnextmthcarfor=parseInt(resultx+paynoval);
	
	
	
	$('#nextmthcarryfor').remove();
	$('.nextmthcarryfor').remove();
	

	$('.nextmthcarryfor').remove();
	$('#nextmthcarryfor').find('input').remove();
	
	$('#nextmthcarryfor, .nextmthcarryfor').find('label').remove();
	$("input[name='nextmthcarryfor']").remove();
	
if(difference == 0)
	{
	
	$('#amttoadd').after('<div class="form-group p-0 nextmthcarryfor"><label for="nextmthcarryfor">Next Month Carry Forward</label><input type="text" class="form-control" id="nextmthcarryfor" name="nextmthcarryfor" disabled="disabled" value="'+finalnextmthcarfor+'"/></div>');
	// $('#paysalbal').after('<div class="form-group p-0 emppaysalstatus"><label
	// for="emppaysalstatus">Status</label><input type="text"
	// class="form-control bg-success" id="emppaysalstatus"
	// name="emppaysalstatus" disabled="disabled" value="COMPLETE"/></div>');
	}
else if(paynoval < subtotalvalue)
	{
	$('#amttoadd').after('<div class="form-group p-0 nextmthcarryfor"><label for="nextmthcarryfor">Next Month Carry Forward</label><input type="text" class="form-control" id="nextmthcarryfor" name="nextmthcarryfor" disabled="disabled" value="'+finalnextmthcarfor+'"/></div>');
	// $('#paysalbal').after('<div class="form-group p-0 emppaysalstatus"><label
	// for="emppaysalstatus">Status</label><input type="text"
	// class="form-control bg-danger" id="emppaysalstatus"
	// name="emppaysalstatus" disabled="disabled" value="PENDING"/></div>');
	}
else if(difference < 0 || paynoval > subtotalvalue)
	{
	alert("Check your amount differnce");
	$('#amttoadd').remove();
	$('.amttoadd').remove();
	$('#subtot').addClass('green-border');
	  $('#subtot').focus();
	$('#limitcorss').after('<div class="form-group p-0 amttoadd"><label for="amttoadd">Salary(Limit Cross Employee - Amount to add)</label><input type="text" class="form-control" id="amttoadd" name="amttoadd" title="How much amount you need to pay for Limit cross employee" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="addlimitcrossempsal(this.value)" autocomlete="off" value=""></div>')
	
	}
else
	{
	alert("check your amount");
	$('#amttoadd').remove();
	$('.amttoadd').remove();
	$('#subtot').addClass('green-border');
	$('#subtot').focus();
	$('#limitcorss').after('<div class="form-group p-0 amttoadd"><label for="amttoadd">Salary(Limit Cross Employee - Amount to add)</label><input type="text" class="form-control" id="amttoadd" name="amttoadd" title="How much amount you need to pay for Limit cross employee" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="addlimitcrossempsal(this.value)" autocomlete="off" value=""></div>')
	
	}
}

/*
 * function getpayingsalstanow(paynow) { let topay=$('#grdsal').val();
 * 
 * 
 * let topayval=parseInt(topay); let paynoval=parseInt(paynow); let
 * difference=parseInt(topayval-paynoval);
 * 
 * $('#paysalbal').remove(); $('.paysalbal').remove();
 * 
 * 
 * $('#emppaysalstatus').remove(); $('.emppaysalstatus').remove();
 * 
 * 
 * 
 * $('.paysalbal').remove(); $('#paysalbal').find('input').remove();
 * $('#paysalbal, .paysalbal').find('label').remove();
 * $("input[name='paysalbal']").remove();
 * 
 * $('.emppaysalstatus').remove(); $('#emppaysalstatus').find('input').remove();
 * $('#emppaysalstatus, .emppaysalstatus').find('label').remove();
 * $("input[name='emppaysalstatus']").remove();
 * 
 * if(difference == 0) {
 * 
 * $('#topaysal').after('<div class="form-group p-0 paysalbal"><label
 * for="paysalbal">Salary Balance</label><input type="text"
 * class="form-control" id="paysalbal" name="paysalbal" disabled="disabled"
 * value="'+difference+'"/></div>'); $('#paysalbal').after('<div
 * class="form-group p-0 emppaysalstatus"><label for="emppaysalstatus">Status</label><input
 * type="text" class="form-control bg-success" id="emppaysalstatus"
 * name="emppaysalstatus" disabled="disabled" value="COMPLETE"/></div>'); }
 * else if(paynoval < topay) { $('#topaysal').after('<div class="form-group p-0
 * paysalbal"><label for="paysalbal">Salary Balance</label><input type="text"
 * class="form-control" id="paysalbal" name="paysalbal" disabled="disabled"
 * value="'+difference+'"/></div>'); $('#paysalbal').after('<div
 * class="form-group p-0 emppaysalstatus"><label for="emppaysalstatus">Status</label><input
 * type="text" class="form-control bg-danger" id="emppaysalstatus"
 * name="emppaysalstatus" disabled="disabled" value="PENDING"/></div>'); } else
 * if(difference < 0 || paynoval > topay) { alert("Check your amount
 * differnce"); $('#topaysal').remove(); $('.topaysal').remove();
 * $('#grdsal').after('<div class="form-group p-0 topaysal"><label
 * for="topaysal">Paying Salary</label><input type="text" class="form-control"
 * id="topaysal" name="topaysal" title="How much amount you need to pay"
 * onkeypress="return event.charCode >= 48 && event.charCode <= 57"
 * onkeyup="getpayingsalstanow(this.value)" autocomlete="off" value=""></div>') }
 * else { alert("check your amount"); $('#topaysal').remove();
 * $('.topaysal').remove(); $('#grdsal').after('<div class="form-group p-0
 * topaysal"><label for="topaysal">Paying Salary</label><input type="text"
 * class="form-control" id="topaysal" name="topaysal" title="How much amount you
 * need to pay" onkeypress="return event.charCode >= 48 && event.charCode <= 57"
 * onkeyup="getpayingsalstanow(this.value)" value=""></div>') } }
 */

function fixedsalaryadd()
{
	let paysal=$('#paysal').val();
	
	let paysalc=parseInt(paysal);
	if(paysalc<0)
	{
		$('#paysal').addClass('green-border');
	alert("Watch carefully...! this is Minus salary(Salary Limit Cross) Calculation");
	return false;
	}
	else
		{
		$('#paysal').removeClass('green-border');
		let datevalue=$('#udatevalue').val();
		let empid=$('#sakgemplist').val();
		let totaldays=$('#totday').val();
		let totalkg=$('#totalkg').val();
		let retkg=$('#retkg').val();
		let finkg=$('#finkg').val();
		let amountperkg=$('#perkg').val();
		let subtotal=$('#subtot').val();
		let epfamout=$('#pfamt').val();
		let insamt=$('#insamt').val();
		
		let totadvancecount=$('#totadcount').val();
		let totaladvanceamt=$('#totadamt').val();
		let amttored=$('#amttored').val();
		let finalsalary=$('#finsal').val();
		
		// let topaysal=$('#topaysal').val();
		// let salbal=$('#paysalbal').val();
		// let salstatus=$('#emppaysalstatus').val();
		let statusfix="active";
		
		let precarfor=$('#precarfor').val();
		let premthsalhol=$('#holdsalamt').val();
		// alert(premthsalhol);
		let thismonthcarfor=$('#carryfor').val();
		let grandsal=$('#grdsal').val();
		
		
	 if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
		alert("Check date value values");
		$('#udatevalue').addClass('green-border');
		$("#udatevalue").fadeIn("slow");
		return false;
		}
	 else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
		alert("Check employee values");
		$('#sakgemplist').addClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 
	 else if(totaldays === 'null' || totaldays === '' || totaldays === null)
		{
		alert("Check total days values");
		$('#totday').addClass('green-border');
		$('#sakgemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 else if(totalkg === 'null' || totalkg === '' || totalkg === null)
		{
	alert("Check total kg values");
	$('#totalkg').removeClass('green-border');
	$('#totday').addClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(retkg === 'null' || retkg === '' || retkg === null)
		{
	alert("Check return kg values");
	$('#retkg').addClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	else if(finkg === 'null' || finkg === '' || finkg === null)
		{
	alert("Check final kg values");
	$('#finkg').addClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	else if(amountperkg=== 'null' || amountperkg === '' || amountperkg === null)
		{
	alert("Check amount per kg values");
	$('#perkg').addClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(subtotal=== 'null' || subtotal === '' || subtotal === null)
		{
	alert("Check sub total values");
	$('#subtot').addClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(epfamout=== 'null' || epfamout === '' || epfamout === null)
		{
	alert("Check pf amount values");
	$('#pfamt').addClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(insamt=== 'null' || insamt === '' || insamt === null)
	{
alert("Check Insurance amount values");
$('#insamt').addClass('green-border');
$('#subtot').removeClass('green-border');
$('#perkg').removeClass('green-border');
$('#finkg').removeClass('green-border');
$('#retkg').removeClass('green-border');
$('#totalkg').removeClass('green-border');
$('#totday').removeClass('green-border');
$('#sakgemplist').removeClass('green-border');
$('#udatevalue').removeClass('green-border');
return false;
		}
	 
	else if(totadvancecount=== 'null' || totadvancecount === '' || totadvancecount === null)
		{
	alert("Check total advance count values");
	
	$('#totadcount').addClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(totaladvanceamt=== 'null' || totaladvanceamt === '' || totaladvanceamt === null)
		{
	alert("Check total advance amount values");
	$('#insamt').removeClass('green-border');
	$('#totadamt').addClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}


	else if(amttored=== 'null' || amttored === '' || amttored === null)
		{
	alert("Check amount to reduced values");
	$('#insamt').removeClass('green-border');
	$('#amttored').addClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(finalsalary=== 'null' || finalsalary === '' || finalsalary === null)
		{
	alert("Check final salary values");
	$('#finsal').addClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(paysal=== 'null' || paysal === '' || paysal === null)
		{
	alert("Check pay salary values");
	$('#paysal').addClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	 
	else if(precarfor=== 'null' || precarfor === '' || precarfor === null)
	{
alert("Check previous month carried amount values");
$('#precarfor').addClass('green-border');
$('#paysal').removeClass('green-border');
$('#finsal').removeClass('green-border');
$('#insamt').removeClass('green-border');
$('#amttored').removeClass('green-border');
$('#totadamt').removeClass('green-border');
$('#totadcount').removeClass('green-border');
$('#pfamt').removeClass('green-border');
$('#subtot').removeClass('green-border');
$('#perkg').removeClass('green-border');
$('#finkg').removeClass('green-border');
$('#retkg').removeClass('green-border');
$('#totalkg').removeClass('green-border');
$('#totday').removeClass('green-border');
$('#sakgemplist').removeClass('green-border');
$('#udatevalue').removeClass('green-border');
return false;
		}
	 
	 
	 else if(thismonthcarfor=== 'null' || thismonthcarfor === '' || thismonthcarfor === null)
		{
	alert("Check this month carried for values");
	$('#carryfor').addClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
	 
	 else if(premthsalhol=== 'null' || premthsalhol === '' || premthsalhol === null)
		{
	alert("Check this previous month hold salary amount values");
	$('#holdsalamt').addClass('green-border');
	$('#carryfor').removeClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
	 else if(grandsal=== 'null' || grandsal === '' || grandsal === null)
		{
	alert("Check grand total values");
	$('#grdsal').addClass('green-border');
	$('#holdsalamt').removeClass('green-border');
	$('#carryfor').removeClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
/*
 * else if(topaysal=== 'null' || topaysal === '' || topaysal === null) {
 * alert("Check these values"); $('#topaysal').addClass('green-border');
 * $('#paysal').removeClass('green-border');
 * $('#finsal').removeClass('green-border');
 * $('#amttored').removeClass('green-border');
 * $('#totadamt').removeClass('green-border');
 * $('#totadcount').removeClass('green-border');
 * $('#pfamt').removeClass('green-border');
 * $('#subtot').removeClass('green-border');
 * $('#perkg').removeClass('green-border');
 * $('#finkg').removeClass('green-border');
 * $('#retkg').removeClass('green-border');
 * $('#totalkg').removeClass('green-border');
 * $('#totday').removeClass('green-border');
 * $('#kgemplist').removeClass('green-border');
 * $('#udatevalue').removeClass('green-border'); return false; }
 */
	 
	/*
	 * else if(salbal=== 'null' || salbal === '' || salbal === null) {
	 * alert("Check the amout what you entered");
	 * $('#paysalbal').addClass('green-border');
	 * $('#paysal').removeClass('green-border');
	 * //$('#topaysal').removeClass('green-border');
	 * $('#finsal').removeClass('green-border');
	 * $('#amttored').removeClass('green-border');
	 * $('#totadamt').removeClass('green-border');
	 * $('#totadcount').removeClass('green-border');
	 * $('#pfamt').removeClass('green-border');
	 * $('#subtot').removeClass('green-border');
	 * $('#perkg').removeClass('green-border');
	 * $('#finkg').removeClass('green-border');
	 * $('#retkg').removeClass('green-border');
	 * $('#totalkg').removeClass('green-border');
	 * $('#totday').removeClass('green-border');
	 * $('#kgemplist').removeClass('green-border');
	 * $('#udatevalue').removeClass('green-border'); return false; }
	 */

	/*
	 * else if(salstatus=== 'null' || salstatus === '' || salstatus === null) {
	 * alert("Refresh the whole page");
	 * $('#topaysal').removeClass('green-border');
	 * $('#emppaysalstatus').addClass('green-border');
	 * $('#paysalbal').removeClass('green-border');
	 * $('#paysal').removeClass('green-border');
	 * $('#finsal').removeClass('green-border');
	 * $('#amttored').removeClass('green-border');
	 * $('#totadamt').removeClass('green-border');
	 * $('#totadcount').removeClass('green-border');
	 * $('#pfamt').removeClass('green-border');
	 * $('#subtot').removeClass('green-border');
	 * $('#perkg').removeClass('green-border');
	 * $('#finkg').removeClass('green-border');
	 * $('#retkg').removeClass('green-border');
	 * $('#totalkg').removeClass('green-border');
	 * $('#totday').removeClass('green-border');
	 * $('#kgemplist').removeClass('green-border');
	 * $('#udatevalue').removeClass('green-border'); return false; }
	 */
	else
		{
		$('#grdsal').removeClass('green-border');
		$('#carryfor').removeClass('green-border');
		$('#precarfor').removeClass('green-border');
		$('#holdsalamt').removeClass('green-border');
		// $('#topaysal').removeClass('green-border');
		// $('#emppaysalstatus').removeClass('green-border');
		// $('#paysalbal').removeClass('green-border');
		$('#paysal').removeClass('green-border');
		$('#finsal').removeClass('green-border');
		$('#insamt').removeClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
		$('#pfamt').removeClass('green-border');
		$('#subtot').removeClass('green-border');
		$('#perkg').removeClass('green-border');
		$('#finkg').removeClass('green-border');
		$('#retkg').removeClass('green-border');
		$('#totalkg').removeClass('green-border');
		$('#totday').removeClass('green-border');
		$('#sakgemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		$.ajax({
		    type:"POST",
		     url:"AddSalarytoEMP",
		     async: false,
		     data: "datevalue="+datevalue+"&empid="+empid+"&totaldays="+totaldays+"&totalkg="+totalkg
		     +"&retkg="+retkg+"&finkg="+finkg+"&amountperkg="+amountperkg+"&subtotal="+subtotal
		     +"&epfamout="+epfamout+"&insamt="+insamt+"&totadvancecount="+totadvancecount+"&totaladvanceamt="+totaladvanceamt
		     +"&amttored="+amttored+"&finalsalary="+paysal+"&premthsalhol="+premthsalhol+
		     "&precarfor="+precarfor+"&thismonthcarfor="+thismonthcarfor+"&grandsal="+grandsal+"&statusfix="+statusfix,
		      success: function(data){
		      $('.content-wrapper').html(data);
		}
		});
		
		}
		}
	 
}

// Add to carry forward button
function addcarryforward()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#sakgemplist').val();
	let totaldays=$('#totday').val();
	let totalkg=$('#totalkg').val();
	let retkg=$('#retkg').val();
	let finkg=$('#finkg').val();
	let amountperkg=$('#perkg').val();
	let subtotal=$('#subtot').val();
	let epfamout=$('#pfamt').val();
	let insamt=$('#insamt').val();
	let totadvancecount=$('#totadcount').val();
	let totaladvanceamt=$('#totadamt').val();
	let amttored=$('#amttored').val();
	let precarfor=$('#precarfor').val();
	let finalsalary=$('#finsal').val();
	let thismonthcarfor=finalsalary;

	let premthsalhol=$('#holdsalamt').val();
	// let paysal=$('#paysal').val();
	// let topaysal=$('#topaysal').val();
	// let salbal=$('#paysalbal').val();
	// let salstatus=$('#emppaysalstatus').val();
	let paysal='0';
	let grandsal='0';
	// let topaysal='0';
	// let salbal='0';
	// let salstatus='COMPLETE';
	let statusfix="active";
	
	// set to amt reduced else condition in ajax
	let tmcarfor=parseInt(thismonthcarfor);
	let resultx =  Math.abs(tmcarfor);
	if(tmcarfor>0)
		{
		alert("Watch carefully...! this is perfect for Salary Calculation");
		return false;
		}
	else
		{
		
		let thismthcarfor=$('#nextmthcarryfor').val();
		let finalpaysalary=$('#amttoadd').val();
		grandsal=finalpaysalary
		/*
		 * alert("this is else part");
		 * 
		 * //let thismonthcarfor=$('#carryfor').val();
		 * 
		 * //let grandsal=$('#grdsal').val();
		 */	
	 if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
		alert("Check date values");
		$('#udatevalue').addClass('green-border');
		$("#udatevalue").fadeIn("slow");
		return false;
		}
	 else if(empid === 'null' || empid === '' || empid === null|| empid===0)
		{
		alert("Check Employee values");
		$('#sakgemplist').addClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 
	 else if(totaldays === 'null' || totaldays === '' || totaldays === null)
		{
		alert("Check total value values");
		$('#totday').addClass('green-border');
		$('#sakgemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 else if(totalkg === 'null' || totalkg === '' || totalkg === null)
		{
	alert("Check total kg values");
	$('#totalkg').removeClass('green-border');
	$('#totday').addClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(retkg === 'null' || retkg === '' || retkg === null)
		{
	alert("Check return kg values");
	$('#retkg').addClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	else if(finkg === 'null' || finkg === '' || finkg === null)
		{
	alert("Check final kg values values");
	$('#finkg').addClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	else if(amountperkg=== 'null' || amountperkg === '' || amountperkg === null)
		{
	alert("Check amount per kg values");
	$('#perkg').addClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(subtotal=== 'null' || subtotal === '' || subtotal === null)
		{
	alert("Check sub total values");
	$('#subtot').addClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(epfamout=== 'null' || epfamout === '' || epfamout === null)
		{
	alert("Check pf amount values");
	$('#pfamt').addClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
		
		else if(insamt=== 'null' || insamt === '' || insamt === null)
		{
	alert("Check Insurance amount values");
	$('#insamt').addClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	else if(totadvancecount=== 'null' || totadvancecount === '' || totadvancecount === null)
		{
	alert("Check total advance count values");
	$('#totadcount').addClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(totaladvanceamt=== 'null' || totaladvanceamt === '' || totaladvanceamt === null)
		{
	alert("Check total advance amount values");
	$('#totadamt').addClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}


	else if(amttored=== 'null' || amttored === '' || amttored === null)
		{
	alert("Check amount to reduced values");
	$('#amttored').addClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(finalsalary=== 'null' || finalsalary === '' || finalsalary === null)
		{
	alert("Check final salary values");
	$('#finsal').addClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(paysal=== 'null' || paysal === '' || paysal === null)
		{
	alert("Check pay salary values");
	$('#paysal').addClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	 
	else if(precarfor=== 'null' || precarfor === '' || precarfor === null)
	{
alert("Check previous month carry forward values");
$('#insamt').removeClass('green-border');
$('#precarfor').addClass('green-border');
$('#paysal').removeClass('green-border');
$('#finsal').removeClass('green-border');
$('#amttored').removeClass('green-border');
$('#totadamt').removeClass('green-border');
$('#totadcount').removeClass('green-border');
$('#pfamt').removeClass('green-border');
$('#subtot').removeClass('green-border');
$('#perkg').removeClass('green-border');
$('#finkg').removeClass('green-border');
$('#retkg').removeClass('green-border');
$('#totalkg').removeClass('green-border');
$('#totday').removeClass('green-border');
$('#sakgemplist').removeClass('green-border');
$('#udatevalue').removeClass('green-border');
return false;
		}
	 
		
		else if(thismthcarfor=== 'null' || thismthcarfor === '' || thismthcarfor === null)
		{
	alert("Enter how much amount you need give salary values");
	$('#amttoadd').addClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
		 else if(premthsalhol=== 'null' || premthsalhol === '' || premthsalhol === null)
			{
			 
			 alert("Check this previous month hold salary amount values");
			 $('#holdsalamt').addClass('green-border');
			 $('#insamt').removeClass('green-border');
			$('#amttoadd').removeClass('green-border');
			$('#precarfor').removeClass('green-border');
			$('#paysal').removeClass('green-border');
			$('#finsal').removeClass('green-border');
			$('#amttored').removeClass('green-border');
			$('#totadamt').removeClass('green-border');
			$('#totadcount').removeClass('green-border');
			$('#pfamt').removeClass('green-border');
			$('#subtot').removeClass('green-border');
			$('#perkg').removeClass('green-border');
			$('#finkg').removeClass('green-border');
			$('#retkg').removeClass('green-border');
			$('#totalkg').removeClass('green-border');
			$('#totday').removeClass('green-border');
			$('#sakgemplist').removeClass('green-border');
			$('#udatevalue').removeClass('green-border');
			return false;
					}
		
		else if(finalpaysalary=== 'null' || finalpaysalary === '' || finalpaysalary === null)
		{
	alert("Enter how much amount you need give salary values");
	$('#holdsalamt').removeClass('green-border');
	$('#insamt').removeClass('green-border');
	$('#amttoadd').addClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#retkg').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sakgemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
		
	else
		{
		$('#amttoadd').removeClass('green-border');
		$('#grdsal').removeClass('green-border');
		$('#insamt').removeClass('green-border');
		$('#carryfor').removeClass('green-border');
		$('#precarfor').removeClass('green-border');
		$('#paysal').removeClass('green-border');
		$('#finsal').removeClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
		$('#pfamt').removeClass('green-border');
		$('#subtot').removeClass('green-border');
		$('#perkg').removeClass('green-border');
		$('#finkg').removeClass('green-border');
		$('#retkg').removeClass('green-border');
		$('#totalkg').removeClass('green-border');
		$('#totday').removeClass('green-border');
		$('#sakgemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		$.ajax({
		    type:"POST",
		     url:"AddSalarytoEMP",
		     async: false,
		     data: "datevalue="+datevalue+"&empid="+empid+"&totaldays="+totaldays+"&totalkg="+totalkg
		     +"&retkg="+retkg+"&finkg="+finkg+"&amountperkg="+amountperkg+"&subtotal="+subtotal
		     +"&epfamout="+epfamout+"&insamt="+insamt+"&totadvancecount="+totadvancecount+"&totaladvanceamt="+totaladvanceamt
		     +"&amttored="+amttored+"&finalsalary="+paysal+
		     "&precarfor="+precarfor+"&thismonthcarfor="+thismthcarfor+"&premthsalhol="+premthsalhol
		     +"&grandsal="+grandsal+"&statusfix="+statusfix,
		      success: function(data){
		      $('.content-wrapper').html(data);
		}
		});
		
		}
		}
}

function getempidnotsal()
{
	let datevalue=$('#udatevalue').val();
	let statis='active';
$(document).ready(function() {
	$('#sakgemplist').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "EmpSalList?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.salempid+'">'+element.salempcode+"-->"+element.salempname+'</option>';
		 	                  });
		 	                  $('#sakgemplist').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#sakgemplist').append('<option value="">No Values</option>');
		                        	               }
		                    });
		});
}
// add employee to per KG amount fixing
$(document).ready(function(){
	  $("#addemptokgprice").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "addemptoperkg.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addempkgpricetype()
{
  var kgprid=$('#kgamttype').val();
   var empid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	empid.push($(this).val());
	    });
	/*
	 * var kgvalue = []; $.each($("input[name='kgvalue']"), function(){
	 * kgvalue.push($(this).val()); }); let saltype=$('#saltype').val();
	 */
	    
  let length=empid.length;
  
  if(empid === 'null' || empid === '' || empid === null|| empid===0)
		{
		alert("Check these values Select these fields");
		$('#studenttable').addClass('green-border');
		 
		$("#selcardbody").fadeIn("slow");
		return false;
		}
  
  else if(kgprid === 'null' || kgprid === '' || kgprid === null)
	{
	alert("Choose proper amount values in KG Price ID");
	$('#kgamttype').addClass('green-border');
	$('#studenttable').removeClass('green-border');
	$("#selcardbody").fadeIn("slow");
	return false;
	}
  else if(length === 'null' || length === '' || length===null || length == 0)
  {
  	$('#selcardbody').removeClass('green-border');
  alert("select proper employees into checkbox");
	$('#studenttable').addClass('green-border');
  return false;
  }
  
/*
 * else if(saltype==='null' || saltype===''||saltype===null) { alert("Select
 * proper Salary Type"); $('#studenttable').removeClass('green-border');
 * $('#saltype').addClass('green-border'); $("#saltype").fadeIn("slow"); }
 */

  else{
  	$('#studenttable').removeClass('green-border');
  	$('#kgamttype').removeClass('green-border');
 
	   var dataString="empid="+empid+"&kgpriid="+kgprid;
	  $.ajax({
     type:"POST",
      url:"AddEmpKGPriceType",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
  }
}

// Employee KG Amount Fix Details
$(document).ready(function(){
	  $("#empkgamountfix").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empkgdetails.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// update employee KG Amount details
$(document).ready(function(){
	$(".upkgamtdetails").click(function(){
	var getempprid=$(this).attr('id'); 
	
	let status="active";
	$.ajax({
	url:"empkgdetails.jsp?getempprid="+getempprid,
	type:"post",
	data:"getempprid="+getempprid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

function updateempkgamt()
{
	let ugetempprid=$(':hidden#ugetempprid').val();
	let kgamttype=$('#kgamttype').val();
	let ustatus=$('#uselectstatus').val();
	
	if(ustatus === 'null' || ustatus === '' || ustatus === null)
	{
	$('#uselectstatus').addClass('green-border');
	  alert("Enter proper status");
	}
	else if(kgamttype === 'null' || kgamttype === '' || kgamttype === null)
	{
		$('#uselectstatus').removeClass('green-border');
		$('#ugetempprid').removeClass('green-border');
		$('#kgamttype').addClass('green-border');
	  alert("Choose Proper KG amount");
}
	else if(ugetempprid === 'null' || ugetempprid === '' || ugetempprid === null)
		{
			$('#uselectstatus').removeClass('green-border');
			$('#ugetempprid').removeClass('green-border');
			$('#kgamttype').removeClass('green-border');
		  alert("Refresh the whole page and try again");
	}
	

		else{
			
			$('#uselectstatus').removeClass('green-border');
			$('#hemppfid').removeClass('green-border');
			  dataString1="ugetempprid="+ugetempprid+"&kgpriid="+kgamttype+"&ustatus="+ustatus;
			  $.ajax({
		       type:"POST",
		        url:"UpdateEmpKGPriceType",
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

// add employee to Hold Type
$(document).ready(function(){
	  $("#empsetholdforsal").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empsetholdforsal.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function setmoempsalhold(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	
	$('#grdsal').remove();
	$('.grdsal').remove();
	
	$('#statusvalue').remove();
	$('.statusvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();

	$('.hiddensalid').remove();
	$('#hiddensalid').remove();
	
	$('#statusvalue, .statusvalue').find('label').remove();
	$('#grdsal, .grdsal').find('label').remove();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetEmpDateSalaryInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#grdsal').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#kgemplist').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary Value</label><input class="form-control p-0" type="text" disabled="disabled" id="grdsal" name="grdsal" style="color:red;font-size:30px;font-weight:bold;" value="'+element.hsempgrandtotalsal+'"/></div>')
              $('#grdsal').after('<div class="form-group p-0 statusvalue"><label for="statusvalue">Set Salary Status</label><select class="form-control" id="statusvalue" name="statusvalue"><option value="">Select value</option><option value="hold">Hold</option></select></div>')
              $('#statusvalue').after('<div class="form-group p-0 hiddensalid"><input class="form-control p-0" type="hidden" id="hiddensalid" name="hiddensalid" value="'+element.hsempsalid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.hsempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#grdsal').append('error')
              	               }
          });
	}
	
	}

function setholdsalary()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#kgemplist').val();
	let salid=$(':hidden#hiddensalid').val();
	let grandtotsal=$('#grdsal').val();
	let salstatus=$('#statusvalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
		}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#kgemplist').addClass('green-border');
		  alert("Select Proper Employee");
		}
		else if(salid === 'null' || salid === '' || salid === null || salid===0)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
		
		  alert("Refresh the page and try again");
		}
	
		else if(grandtotsal === 'null' || grandtotsal === '' || grandtotsal === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').addClass('green-border');
				alert("Refresh the page and try again");
		}
		else if(salstatus === 'null' || salstatus === '' || salstatus === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').removeClass('green-border');
				$('#statusvalue').addClass('green-border');
				alert("Select Proper Salary status");
	}
		else{
			
			  dataString1="datevalue="+datevalue+"&empid="+empid+"&salid="+salid+"&grandtotsal="+grandtotsal+"&salstatus="+salstatus;
			  $.ajax({
		       type:"POST",
		        url:"AddMoEmpSalHold",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#statusvalue").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

// LAMO Hold salary to be released
$(document).ready(function(){
	  $("#moholdsalreleased").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "moholdsalreleased.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getempidholdsal()
{
	let datevalue=$('#udatevalue').val();
	let statis='hold';
$(document).ready(function() {
	$('#sakgemplist').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "MOEmpHoldSalList?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.hsalempid+'">'+element.hsalempcode+"-->"+element.hsalempname+'</option>';
		 	                  });
		 	                  $('#sakgemplist').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#sakgemplist').append('<option value="">No Values</option>');
		                        	               }
		                    });
		});
}

function getholdsalempdetail(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	
	$('#grdsal').remove();
	$('.grdsal').remove();
	
	$('#statusvalue').remove();
	$('.statusvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();

	$('.hiddensalid').remove();
	$('#hiddensalid').remove();
	
	$('#statusvalue, .statusvalue').find('label').remove();
	$('#grdsal, .grdsal').find('label').remove();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetEmpDateSalaryInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#grdsal').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#sakgemplist').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary Value</label><input class="form-control p-0" type="text" disabled="disabled" id="grdsal" name="grdsal" style="color:red;font-size:30px;font-weight:bold;" value="'+element.hsempgrandtotalsal+'"/></div>')
              $('#grdsal').after('<div class="form-group p-0 statusvalue"><label for="statusvalue">Set Salary Status</label><select class="form-control" id="statusvalue" name="statusvalue"><option value="">Select value</option><option value="released">Released</option></select></div>')
              $('#statusvalue').after('<div class="form-group p-0 hiddensalid"><input class="form-control p-0" type="hidden" id="hiddensalid" name="hiddensalid" value="'+element.hsempsalid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.hsempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#grdsal').append('error')
              	               }
          });
	}
	
	}

function setholdsaltorelease()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#sakgemplist').val();
	let salid=$(':hidden#hiddensalid').val();
	let grandtotsal=$('#grdsal').val();
	let salstatus=$('#statusvalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
		}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#sakgemplist').addClass('green-border');
		  alert("Select Proper Employee");
		}
		else if(salid === 'null' || salid === '' || salid === null || salid===0)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
		
		  alert("Refresh the page and try again");
		}
	
		else if(grandtotsal === 'null' || grandtotsal === '' || grandtotsal === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').addClass('green-border');
				alert("Refresh the page and try again");
		}
		else if(salstatus === 'null' || salstatus === '' || salstatus === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').removeClass('green-border');
				$('#statusvalue').addClass('green-border');
				alert("Select Proper Salary status");
	}
		else{
			
			  dataString1="datevalue="+datevalue+"&empid="+empid+"&salid="+salid+"&grandtotsal="+grandtotsal+"&salstatus="+salstatus;
			  $.ajax({
		       type:"POST",
		        url:"MoEmpSalHoldtoRelease",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#statusvalue").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

// single deparatment delete
function deletepfemptype(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteEmpPFType",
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

// get Salary Details
$(document).ready(function(){
	  $("#getsalaryreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empsalaryhistory.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}
});
});
});

// get date based salary list
function getsalarydetails()
{
	let udatevalue=$('#udatevalue').val();
		
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"empsalaryhistory.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}



// get Salary Details
$(document).ready(function(){
	  $("#getsalarybankreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empsalarybankreport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}
});
});
});

// get date based salary list
function getsalarybankdetails()
{
	let udatevalue=$('#udatevalue').val();
		
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"empsalarybankreport.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}



// get Salary Details
$(document).ready(function(){
	  $("#getbanknamereport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empsalarybanknamereport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}
});
});
});

// set values for bank name report
function getbanknamereport()
{
	let udatevalue=$('#udatevalue').val();
	let bankname=$('#bankname').val();
	
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else if(bankname === 'null' || bankname === '' || bankname === null)
  		{
  				
  		$('#bankname').addClass('green-border');
  		$('#udatevalue').removeClass('green-border');
  		  alert("Select Bank Name");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  			$('#bankname').removeClass('green-border');
  			dataString="udatevaluer="+udatevalue+"&bankname="+bankname;
  					$.ajax({
  						        type:"POST",
  						        url:"empsalarybanknamereport.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

function setdatevalueonpage()
{
	let udatevalue=$('#udatevalue').val();
	// let bankname=$('#bankname').val();
	
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		/*
		 * else if(bankname === 'null' || bankname === '' || bankname === null) {
		 * 
		 * $('#bankname').addClass('green-border');
		 * $('#udatevalue').removeClass('green-border'); alert("Select Bank
		 * Name"); }
		 */
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  			// $('#bankname').removeClass('green-border');
  			dataString="getdatevaluefromform="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"dailykgentry.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

function getunlistempid()
{
	// let datevalue=$('#udatevalue').val();
	let datevalue=$(':hidden#hiddendate').val();
	let statis='active';
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
				
		$('#udatevalue').addClass('green-border');
		  alert("Select proper date and click set button");
				}
	else{
	$('#empbulkid').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "EmpIDandName?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.quempid+'">'+element.quempcode+"-->"+element.quempname+'</option>';
		 	                  });
		 	                  $('#empbulkid').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#empbulkid').append('<option value="">No Values</option>');
		                        	               }
		                    });
	}
}

// Department based employee details
$(document).ready(function(){
	  $("#deptbaseempdetails").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let status='active';
  $.ajax({url: "deptbaseempdetails.jsp?status="+status, 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});
});



// get department based employee list
function setdepttype()
{
	$(document).ready(function(){
	
	    let status='active';
	    let dept=$('#depttype').val();
	  
  $.ajax({url: "deptbaseempdetails.jsp?status="+status+"&deptvalueget="+dept, 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});

}

// get department based employee bank list
function setdepttypebank()
{
	$(document).ready(function(){
	
	    let status='active';
	    let dept=$('#depttype').val();
	     $.ajax({url: "empbankdetails.jsp?status="+status+"&deptvalueget="+dept, 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});

}

function setimgupdatetype()
{
	$(document).ready(function(){
	
	    let status='active';
	    let dept=$('#depttype').val();
	     $.ajax({url: "employeeimageupdate.jsp?status="+status+"&deptvalueget="+dept, 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});

}


function setdepttypequitemp()
{
	$(document).ready(function(){
	
	    let status='active';
	    let dept=$('#depttype').val();
	     $.ajax({url: "quitemplist.jsp?status="+status+"&deptvalueget="+dept, 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});

}

// Department based employee details
$(document).ready(function(){
	  $("#shiftempdet").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let status='active';
  $.ajax({url: "shiftempdetails.jsp?status="+status, 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});
});

function setshiftemp()
{
	$(document).ready(function(){
	
	    let status='active';
	    let dept=$('#depttype').val();
	     $.ajax({url: "shiftempdetails.jsp?status="+status+"&deptvalueget="+dept, 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});

}

// update employee form
$(document).ready(function(){
	$(".shiftemp").click(function(){
		 
	 var empid=$(this).attr('id'); 
		 alert(empid);
		let status="active";
	$.ajax({
	url:"shiftempdetails.jsp",
	data:"empidvalue1="+empid+"&status="+status,
	type:"post",	
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}

	});
	});
});

function insertshiftemp()
{

// Shift employee details form goes to add values into db
$(document).ready(function(){
	
	let uempid=$(':hidden#uempidval').val();
	let uolddepid=$(':hidden#uolddepid').val();
	let usoldempcode=$('#usoldempcode').val();
	let newempdep=$('#newempdep').val();
	let empcode=$('#empcode').val();
	
	if(uempid === 'null' || uempid === '' || uempid === null|| uempid ===0)
	{
			
	// $('#uempidval').addClass('green-border');
	  alert("refresh the whole page and try again");
			}
	else if(uolddepid === 'null' || uolddepid === '' || uolddepid === null|| uolddepid ===0)
	{
			
	// $('#uempidval').addClass('green-border');
	  alert("refresh the whole page and try again");
			}
	else if(usoldempcode === 'null' || usoldempcode === '' || usoldempcode === null|| usoldempcode ===0)
	{
			
	$('#usoldempcode').addClass('green-border');
	  alert("refresh the whole page and try again");
			}
	else if(newempdep === 'null' || newempdep === '' || newempdep === null|| newempdep ===0)
	{
			
	$('#newempdep').addClass('green-border');
	$('#usoldempcode').removeClass('green-border');
	  alert("Select Proper department");
	}
	else if(empcode === 'null' || empcode === '' || empcode === null|| empcode ===0)
	{
			
	$('#newempdep').addClass('green-border');
	
	$('#usoldempcode').removeClass('green-border');
	  alert("Select Proper department");
	}
	
	else{
	$.ajax({
		url:"AddShiftEmployee",
		data:"uempidvalue="+uempid+"&uolddepid="+uolddepid+"&usoldempcode="+usoldempcode+"&newempdep="+newempdep+"&empcode="+empcode+"&status="+status,
		type:"post",	
		async: false,
		success:function(data){
		$(".content-wrapper").html(data);
		}

		});
	}
});	
}
// employee code and increase value in shift employee
function getempcodeshift()
{
		$(document).ready(function() {
		$('#empcode, .empcode').find('input').remove();
		$('#empcode, .empcode').find('label').remove();
		$('.empcode').remove();
		let depid=$('#newempdep').val();
		$.ajax({
						method:'POST',
			            url: "GetEmpIDIncre",
			            data:{depid:depid},
			              dataType: 'json',
			              success : function(json) {
			 	          var info1=json.data;
			 	         $.each(info1, function(index, element) {
				           $('#newempdep').after('<div class="form-group p-0 empcode"><label for="empcode">Employee ID</label><input class="form-control p-0" type="text" id="empcode" name="empcode"style="color:red;font-weight: bold;font-size:25px;" value="'+element.empcodevalue+'" readonly/></div>');
				          });
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        	   $('#newempdep').after('<input type="text" disabled="disabled" value="No Value"/>');
				 	       }
			          });
			});
}

// Daily Quick entry Value
$(document).ready(function(){
	  $("#quickstandentry").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "dailyquickstandentry.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function standentemppho(empid)
{
let empidvalue=empid;

$('#empohoto').remove();
$('.empohoto').remove();	
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#standemplist').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#standemplist').removeClass('green-border');
		
	$.ajax({
	     method: "GET",
              url: "GetEmployeePhoto",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	}
	
		
}

function addquickstand()
{
	let empid=$('#standemplist').val();
	let standvalue=$('#standvalue').val();
	if(empid==='null' || empid===''||empid===null || empid===0)
	  {
	  alert("Select proper employee");
	  $('#standemplist').addClass('green-border');
		$("#standemplist").fadeIn("slow");
		return false;
	  }
	else if(standvalue==='null' || standvalue===''||standvalue===null)
		{
		 alert("Enter KG Value");
		  $('#standemplist').removeClass('green-border');
		  $('#standvalue').addClass('green-border');
			$("#standvalue").fadeIn("slow");
			return false;
		}
	else
		{
		$('#standemplist').removeClass('green-border');
	  	$('#standvalue').removeClass('green-border');
		   var dataString="empid="+empid+"&standvalue="+standvalue;
		  $.ajax({
	     type:"POST",
	      url:"AddDailyQuickStandEntry",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}

// update Daily Kg Value
$(document).ready(function(){
	  $("#dailystandvalueupdate").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "updatedailystand.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getempinfostand(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	$('#getvalue').remove();
	$('#standoldvalue').remove();
	$('#curstandvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();
	$('.standoldvalue').remove();
	
	$('.curkgvalue').remove();
	$('.hiddendastandid').remove();
	$('#hiddendastandid').remove();
	$('#standoldvalue, .standoldvalue').find('label').remove();
	$('#curstandvalue, .curstandvalue').find('label').remove();
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetEmployeeStandInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#standoldvalue').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#standempid').after('<div class="form-group p-0 standoldvalue"><label for="standoldvalue">Old Stand Value</label><input class="form-control p-0" type="text" disabled="disabled" id="standoldvalue" name="standoldvalue" value="'+element.ustastand+'"/></div>')
              $('#standoldvalue').after('<div class="form-group p-0 curstandvalue"><label for="curstandvalue">Current Stand</label><input class="form-control p-0" type="text" id="curstandvalue" name="curstandvalue" onkeypress="return event.charCode == 46 || (event.charCode >= 48 && event.charCode <= 57)" value=""/></div>')
              $('#curstandvalue').after('<div class="form-group p-0 hiddendastandid"><input class="form-control p-0" type="hidden" id="hiddendastandid" name="hiddendastandid" value="'+element.udastandid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="data:image/jpeg;base64,'+element.ustandempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#standoldvalue').append('error')
              	               }
          });
	}
	
	}

function updateempstand()
{
	let datevalue=$('#udatevalue').val();
	let curstandvalue=$('#curstandvalue').val();
	let empid=$('#standempid').val();
	let dastandid=$(':hidden#hiddendastandid').val();
	
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#standempid').addClass('green-border');
		  alert("Select Proper Employee");
	}
		else if(curstandvalue === 'null' || curstandvalue === '' || curstandvalue === null)
	{
			$('#udatevalue').removeClass('green-border');
			$('#standempid').removeClass('green-border');
	$('#curstandvalue').addClass('green-border');
	  alert("Enter Proper value");
}
	
		else if(dastandid === 'null' || dastandid === '' || dastandid === null)
		{
				$('#udatevalue').addClass('green-border');
				$('#standempid').addClass('green-border');
		$('#curstandvalue').addClass('green-border');
		  alert("Refresh the page and try again");
	}
		else{
			
			  dataString1="dastandid="+dastandid+"&curstandvalue="+curstandvalue;
			  $.ajax({
		       type:"POST",
		        url:"UpdateDailyStandEntry",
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



// daily stand entry
$(document).ready(function(){
	  $("#dailybulkstand").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "dailystandentry.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function setdateonstandentry()
{
	let udatevalue=$('#udatevalue').val();
	// let bankname=$('#bankname').val();
	
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		/*
		 * else if(bankname === 'null' || bankname === '' || bankname === null) {
		 * 
		 * $('#bankname').addClass('green-border');
		 * $('#udatevalue').removeClass('green-border'); alert("Select Bank
		 * Name"); }
		 */
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  			// $('#bankname').removeClass('green-border');
  			dataString="getdatevaluefromform="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"dailystandentry.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

function getunlistempidstand()
{
	// let datevalue=$('#udatevalue').val();
	let datevalue=$(':hidden#hiddendate').val();
	let statis='active';
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
				
		$('#udatevalue').addClass('green-border');
		  alert("Select proper date and click set button");
				}
	else{
	$('#empbulkid').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "EmpIDStandBased?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.quempid+'">'+element.quempcode+"-->"+element.quempname+'</option>';
		 	                  });
		 	                  $('#empbulkid').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#empbulkid').append('<option value="">No Values</option>');
		                        	               }
		                    });
	}
}

function addquickstanddate()
{
	let datevalue=$(':hidden#hiddendate').val();
	let empid=$('#empbulkid').val();
	let standvalue=$('#standvalue').val();
	if(datevalue==='null' || datevalue===''||datevalue===null)
	  {
	  alert("Select proper date");
	  $('#udatevalue').addClass('green-border');
		$("#udatevalue").fadeIn("slow");
		return false;
	  }
	
	else if(empid==='null' || empid===''||empid===null || empid===0)
	  {
	  alert("Select proper employee");
	  $('#udatevalue').removeClass('green-border');
	  $('#empbulkid').addClass('green-border');
		$("#empbulkid").fadeIn("slow");
		return false;
	  }
	else if(standvalue==='null' || standvalue===''||standvalue===null)
		{
		 alert("Select proper employee");
		  $('#empbulkid').removeClass('green-border');
		  $('#standvalue').addClass('green-border');
			$("#standvalue").fadeIn("slow");
			return false;
		}
	else
		{
		$('#empbulkid').removeClass('green-border');
	  	$('#standvalue').removeClass('green-border');
		   var dataString="empid="+empid+"&standvalue="+standvalue+"&datevalue="+datevalue;
		  $.ajax({
	     type:"POST",
	      url:"AddDailyDateStandEntry",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}

// set price per kg
$(document).ready(function(){
	  $("#fixstandprice").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "priceperstandfixing.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// add Stand amount
function addstandamount()
{
	let standamt=$('#standamt').val();
	let fixingdate=$('#fixingdate').val();
	if(standamt === 'null' || standamt === '' || standamt === null)
	{
		$('#standamt').addClass('green-border');
		alert("Enter Stand Amount");
	}
		else if(fixingdate === 'null' || fixingdate === '' || fixingdate === null)
		{
				$('#standamt').removeClass('green-border');
				$('#fixingdate').addClass('green-border');
				alert("Enter Fixing Date");
		}
		else{
			$('#standamt').removeClass('green-border');
			$('#fixingdate').removeClass('green-border');
			dataString1="standamt="+standamt+"&fixingdate="+fixingdate;
			  $.ajax({
		      type:"POST",
		      url:"AddPricePerStand",
		      async: false,
		      data: dataString1,
		          success: function(data){
		        $('.content-wrapper').html(data);
		   }
		 });
		}
}

// update kg price details
$(document).ready(function(){
	
	$(".editstandamtsta").click(function(){
		/* $("#updatekgamt-modal").modal("show") */
	var upstandpriid=$(this).attr('id'); 
		
	$.ajax({
	url:"priceperstandfixing.jsp?getstandpriid="+upstandpriid,
	type:"post",
	data:"getstandpriid="+upstandpriid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// update stand price amount
function updatestandpriceamount()
{
	let upstandpriid=$(':hidden#upstandpriid').val();
	let status=$('#uselectstatus').val();
	if(status === 'null' || status === '' || status === null)
	{
		$('#uselectstatus').addClass('green-border');
		alert("Select proper amount status");
	}
	else
	{
		$('#uselectstatus').removeClass('green-border');
		dataString1="kgstatus="+status+"&upstandpriid="+upstandpriid;
		  $.ajax({
	      type:"POST",
	      url:"UpdatePricePerStand",
	      async: false,
	      data: dataString1,
	          success: function(data){
	        	$('.content-wrapper').html(data);
	   }
	 });
	}
}

// Delete pf amount
function deletekgamt(id) {

    if (confirm("Are you sure?, Do you want to delete this amount?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeletePricePerKG",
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

// date wise kg report
$(document).ready(function(){
	  $("#datestandreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"singledatestandreport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});
// date wise report
function viewdatewstandreport()
{
$(document).ready(function() {
	    let datevalue=$('#datereport').val();
	    if(datevalue==='null' || datevalue===''||datevalue===null)
		  {
		  alert("Choose proper date");
		  $('#datereport').addClass('green-border');
			$("#datereport").fadeIn("slow");
			return false;
		  }
	    else
	    	{
	    	  $('#datereport').removeClass('green-border');
	    $.ajax({
	    	url:"singledatestandreport.jsp?datevalue="+datevalue, 
	    	type:"post",
	    	data:"datevalue="+datevalue,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

// date range Binding Department Stand info report
$(document).ready(function(){
	  $("#daterangestandreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "daterangestandreport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
	  });
});

// table view of get range based info page
function getdaterangestandinfo()
{
$(document).ready(function() {
	       let dategetone=$('#atdateone').val();
	       let dategettwo=$('#atdatetwo').val();
					$.ajax({
						        type:"POST",
						        url:"daterangestandreport.jsp",
						        async: false,
						        data: "dategetone="+dategetone+"&dategettwo="+dategettwo,
						        success: function(data){
						        $('.content-wrapper').html(data);
						   }
						 });
						return true;
		         });
}

function getdepidemplist(depid)
{
let status="active";
	/* $(document).ready(function() { */
		$('#adempidvalue').find('option').remove();
			

						$.ajax({
									method: "POST",
			                        url: "DeptBasedEmpList?getdeptid="+depid+"&statusvalue="+status,
			                        dataType: 'json',
			                        success : function(json) {
			 	                    var info1=json.data;
			 	                    var sessionlistval;
			 	                    sessionlistval = '<option value="">Select Any value</option>';
			 	                    $.each(info1, function(index, element) {
				                        var info = element.jsonString;
				                        $.each(info1, function(index, element) {
				                        	 });  	                  
				                        sessionlistval += '<option value="'+element.adempid+'">'+element.adempcode+"-->"+element.adempname+'</option>';
			 	                  });
			 	                  $('#adempidvalue').append(sessionlistval);
			                        },	                                          
			                        async: false,
			                        global: false,
			                        error: function () {
			                        	$('#adempidvalue').append('<option value="">No Values</option>');
			                        	               }
			                    });
			/* }); */
	}	
function getempphoto(empid)
{
let empidvalue=empid;

$('#empohoto').remove();
$('.empohoto').remove();	
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#adempidvalue').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#adempidvalue').removeClass('green-border');
		
	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	}
			
}

// add employee to per Stand amount fixing
$(document).ready(function(){
	  $("#addemptostandprice").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "addemptoperstand.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// add employees into stand price type
function addempstandpricetype()
{
  var standprid=$('#standamttype').val();
  
  var empid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	empid.push($(this).val());
	    });
	/*
	 * var kgvalue = []; $.each($("input[name='kgvalue']"), function(){
	 * kgvalue.push($(this).val()); }); let saltype=$('#saltype').val();
	 */
	    
  let length=empid.length;
  
  if(empid === 'null' || empid === '' || empid === null|| empid===0)
		{
		alert("Check these values Select these fields");
		$('#studenttable').addClass('green-border');
		 
		$("#selcardbody").fadeIn("slow");
		return false;
		}
  
  else if(standprid === 'null' || standprid === '' || standprid === null)
	{
	alert("Choose proper amount values in Stand Price");
	$('#standamttype').addClass('green-border');
	$('#studenttable').removeClass('green-border');
	$("#selcardbody").fadeIn("slow");
	return false;
	}
  else if(length === 'null' || length === '' || length===null || length == 0)
  {
  	$('#selcardbody').removeClass('green-border');
  alert("select proper employees into checkbox");
	$('#studenttable').addClass('green-border');
  return false;
  }
  
/*
 * else if(saltype==='null' || saltype===''||saltype===null) { alert("Select
 * proper Salary Type"); $('#studenttable').removeClass('green-border');
 * $('#saltype').addClass('green-border'); $("#saltype").fadeIn("slow"); }
 */

  else{
  	$('#studenttable').removeClass('green-border');
  	$('#standamttype').removeClass('green-border');
 
	   var dataString="empid="+empid+"&standprid="+standprid;
	  $.ajax({
     type:"POST",
      url:"AddEmpStandPriceType",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
  }
}


// Employee Stand Amount Fix Details
$(document).ready(function(){
	  $("#empstandamountfix").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empstanddetails.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

$(document).ready(function(){
	$(".upstandamtdetails").click(function(){
	var getempprid=$(this).attr('id'); 
	
	let status="active";
	$.ajax({
	url:"empstanddetails.jsp?getempprid="+getempprid,
	type:"post",
	data:"getempprid="+getempprid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

function updateempstandamt()
{
	let ugetempprid=$(':hidden#ugetempprid').val();
	let standamttype=$('#standamttype').val();
	let ustatus=$('#uselectstatus').val();
	
	if(ustatus === 'null' || ustatus === '' || ustatus === null)
	{
	$('#uselectstatus').addClass('green-border');
	  alert("Enter proper status");
	
	}
	else if(standamttype === 'null' || standamttype === '' || standamttype === null)
	{
		$('#uselectstatus').removeClass('green-border');
		$('#ugetempprid').removeClass('green-border');
		$('#standamttype').addClass('green-border');
		
	  alert("Choose Proper Stand amount");
}
	else if(ugetempprid === 'null' || ugetempprid === '' || ugetempprid === null)
		{
			$('#uselectstatus').removeClass('green-border');
			$('#ugetempprid').removeClass('green-border');
			$('#standamttype').removeClass('green-border');
		  alert("Refresh the whole page and try again");
	}
	else{
			$('#uselectstatus').removeClass('green-border');
			$('#hemppfid').removeClass('green-border');
			  dataString1="ugetempprid="+ugetempprid+"&standpriid="+standamttype+"&ustatus="+ustatus;
			  $.ajax({
		       type:"POST",
		        url:"UpdateEmpStandPriceType",
		        async: false,
		        data: dataString1,
		            success: function(data){
		        	isFormValid1=data;
		        	/* $("#updateyearbtn").attr("disabled", true); */
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

// LABD salary fix
$(document).ready(function(){
	  $("#bdfixsalary").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "bdempsalfix.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getbdempidnotsal()
{
	let datevalue=$('#udatevalue').val();
	let statis='active';
$(document).ready(function() {
	$('#sastandemplist').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "BDEmpSalList?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.bdsalempid+'">'+element.bdsalempcode+"-->"+element.bdsalempname+'</option>';
		 	                  });
		 	                  $('#sastandemplist').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#sastandemplist').append('<option value="">No Values</option>');
		                        	               }
		                    });
		});
}

function bdsalarycalculated(empid)
{
	let datevalue=$('#udatevalue').val();
let empidvalue=empid;
$('#amttoadd').remove();
$('.amttoadd').remove();

$('#empohoto').remove();
$('.empohoto').remove();
$('#empdoj').remove();
$('.empdoj').remove();

$('#empdep').remove();
$('.empdep').remove();

$('#totkg').remove();
$('.totakg').remove();

$('#emppresal').remove();
$('.emppresal').remove();

$('#totday').remove();
$('.totday').remove();

$('#totalstand').remove();
$('.totalstand').remove();

$('#retkg').remove();
$('.retkg').remove();

$('#finkg').remove();
$('.finkg').remove();

$('#perkg').remove();
$('.perkg').remove();

$('#subtot').remove();
$('.subtot').remove();

$('#holdsalamt').remove();
$('.holdsalamt').remove();

$('#pfamt').remove();
$('.pfamt').remove();

$('#totadcount').remove();
$('.totadcount').remove();

$('#totadamt').remove();
$('.totadamt').remove();

$('#amttored').remove();
$('.amttored').remove();

$('#paysal').remove();
$('.paysal').remove();

$('#precarfor').remove();
$('.precarfor').remove();

$('#topaysal').remove();
$('.topaysal').remove();

$('#finsal').remove();
$('.finsal').remove();

$('#empadhistory').find('tr').remove();
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#sastandemplist').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#sastandemplist').removeClass('green-border');
		
	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	  $('#empdoj').append('No Records')
       	  $('#empdep').append('No Records')
       	   }
          else
       	   	{
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
              $('#valueget').after('<div class="form-group p-0 empdoj"><label for="empdoj">Date of Join</label><input type="text" class="form-control" id="empdoj" name="empdoj" disabled="disabled" title="Date of join" value="'+element.qeukgempdoj+'"></div>')
              $('#empdoj').after('<div class="form-group p-0 empdep"><label for="empdep">Department</label><input type="text" class="form-control" id="empdep" name="empdep" disabled="disabled" title="Employee Department" value="'+element.qeukgempdep+'"></div>')
              $('#limitcorss').after('<div class="form-group p-0 amttoadd"><label for="amttoadd">Salary(Limit Cross Employee - Amount to add)</label><input type="text" class="form-control" id="amttoadd" name="amttoadd" title="How much amount you need to pay for Limit cross employee" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="addlimitcrossempsal(this.value)" autocomlete="off" value=""></div>')
                    });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	
	// this is for total advance
	// will set controller for salary fixing
	$.ajax({
		
	     type: "GET",
              url: "GetBDEmpSalaryFixDetails?empidforsal="+empidvalue+"&datevalueforsal="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#totad').append('No records');
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
              $('#sastandemplist').after('<div class="form-group p-0 totday"><label for="totday">Total Days</label><input type="text" class="form-control" id="totday" name="totday" disabled="disabled" title="Total days for stand for binding" value="'+element.esftotday+'"></div>')
              $('#totday').after('<div class="form-group p-0 totalstand"><label for="totalstand">Total Stand (without minus)</label><input type="text" class="form-control" id="totalstand" name="totalstand" disabled="disabled" title="Sum of Total totalstand " value="'+element.esftotstand+'"></div>')
             
              $('#totalstand').after('<div class="form-group p-0 perstand"><label for="perstand">Amount Per Stand</label><input type="text" class="form-control" id="perstand" name="perstand" disabled="disabled" title="Per Stand" value=" '+element.esfstandamt+'"></div>')
              $('#perstand').after('<div class="form-group p-0 subtot"><label for="subtot">Sub Total Amount (Rs.)</label><input type="text" class="form-control" id="subtot" name="subtot" disabled="disabled" title="Sub Total Amount (Final Stand * Per Stand Amount)" value="'+element.esfsubtot1+'"></div>')
              $('#subtot').after('<div class="form-group p-0 pfamt"><label for="pfamt">EPF Amount (Rs.)</label><input type="text" class="form-control" id="pfamt" name="pfamt" disabled="disabled" title="Employee PF Amount" value="'+element.esfpfamt+'"></div>')
              $('#pfamt').after('<div class="form-group p-0 totadcount"><label for="totadcount">Total Advance Count</label><input type="text" class="form-control" id="totadcount" name="totadcount" disabled="disabled" title="Employee Total Advance Count" value="'+element.esftotadcount+'"></div>')
              $('#totadcount').after('<div class="form-group p-0 totadamt"><label for="totadamt">Total Advance Amount</label><input type="text" class="form-control" id="totadamt" name="totadamt" disabled="disabled" title="Employee Total Advance Amount" value="'+element.esftotadamt+'"></div>')
              $('#totadamt').after('<div class="form-group p-0 precarfor"><label for="precarfor">Preious Month Carry Forwarded Amount</label><input type="text" class="form-control" id="precarfor" name="precarfor" disabled="disabled" title="Upto previous month Carried forward Amount" value="'+element.esfamttocarry+'"></div>')
              $('#precarfor').after('<div class="form-group p-0 amttored"><label for="amttored">Amount to Reduced</label><input type="text" class="form-control" id="amttored" name="amttored" disabled="disabled" title="Amount need to reduced= total advance amount+pfamount" value="'+element.esfamttored+'"></div>')
              $('#amttored').after('<div class="form-group p-0 finsal"><label for="finsal">Final Amount</label><input type="text" class="form-control" id="finsal" name="finsal" disabled="disabled" title="Employee Final Salary" value="'+element.esffinalsal+'"></div>')
              $('#finsal').after('<div class="form-group p-0 holdsalamt"><label for="holdsalamt">Previous Month Hold Salary Amount</label><input type="text" class="form-control" id="holdsalamt" name="holdsalamt" disabled="disabled" title="Employee Previous month hold Salary" value="'+element.esfholdsalamt+'"></div>')
              $('#holdsalamt').after('<div class="form-group p-0 paysal"><label for="paysal">Salary</label><input type="text" style="color:green;font-size:20px;" class="form-control" id="paysal" name="finsal" disabled="disabled" title="Employee Final Salary" value="'+element.esffinalpaysal+'"></div>')
              $('#paysal').after('<div class="form-group p-0 carryfor"><label for="carryfor">Carry Forward(to Next Month)</label><input type="text" class="form-control" id="carryfor" name="carryfor" title="How much amount you need carry forward to next month" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="getgrandtotalsalary(this.value)" autocomlete="off" value=""></div>')
             
              
              
              /* font-weight:bold; */
              count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#totad').append('<b>error</b>')
              	               }
          });
	}
	
		
}


function bdfixedsalaryadd()
{
	let paysal=$('#paysal').val();
	
	let paysalc=parseInt(paysal);
	if(paysalc<0)
	{
		$('#paysal').addClass('green-border');
	alert("Watch carefully...! this is Minus salary(Salary Limit Cross) Calculation");
	return false;
	}
	else
		{
		$('#paysal').removeClass('green-border');
		let datevalue=$('#udatevalue').val();
		let empid=$('#sastandemplist').val();
		let totaldays=$('#totday').val();
		let totalstand=$('#totalstand').val();
		
		let amountperstand=$('#perstand').val();
		let subtotal=$('#subtot').val();
		let epfamout=$('#pfamt').val();
		let totadvancecount=$('#totadcount').val();
		let totaladvanceamt=$('#totadamt').val();
		let amttored=$('#amttored').val();
		let finalsalary=$('#finsal').val();
		
		// let topaysal=$('#topaysal').val();
		// let salbal=$('#paysalbal').val();
		// let salstatus=$('#emppaysalstatus').val();
		let statusfix="active";
		
		let precarfor=$('#precarfor').val();
		let premthsalhol=$('#holdsalamt').val();
		// alert(premthsalhol);
		let thismonthcarfor=$('#carryfor').val();
		let grandsal=$('#grdsal').val();
		
		
	 if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
		alert("Check date value values");
		$('#udatevalue').addClass('green-border');
		$("#udatevalue").fadeIn("slow");
		return false;
		}
	 else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
		alert("Check employee values");
		$('#sastandemplist').addClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 
	 else if(totaldays === 'null' || totaldays === '' || totaldays === null)
		{
		alert("Check total days values");
		$('#totday').addClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 else if(totalstand === 'null' || totalstand === '' || totalstand === null)
		{
	alert("Check total stand values");
	$('#totalstand').removeClass('green-border');
	$('#totday').addClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	
	else if(amountperstand=== 'null' || amountperstand === '' || amountperstand === null)
		{
	alert("Check amount per stand values");
	$('#perstand').addClass('green-border');
	
	$('#totalkg').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(subtotal=== 'null' || subtotal === '' || subtotal === null)
		{
	alert("Check sub total values");
	$('#subtot').addClass('green-border');
	$('#perstand').removeClass('green-border');

	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(epfamout=== 'null' || epfamout === '' || epfamout === null)
		{
	alert("Check pf amount values");
	$('#pfamt').addClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstand').removeClass('green-border');
	
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(totadvancecount=== 'null' || totadvancecount === '' || totadvancecount === null)
		{
	alert("Check total advance count values");
	$('#totadcount').addClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstand').removeClass('green-border');
	
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(totaladvanceamt=== 'null' || totaladvanceamt === '' || totaladvanceamt === null)
		{
	alert("Check total advance amount values");
	$('#totadamt').addClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstand').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}


	else if(amttored=== 'null' || amttored === '' || amttored === null)
		{
	alert("Check amount to reduced values");
	$('#amttored').addClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstand').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(finalsalary=== 'null' || finalsalary === '' || finalsalary === null)
		{
	alert("Check final salary values");
	$('#finsal').addClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstand').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(paysal=== 'null' || paysal === '' || paysal === null)
		{
	alert("Check pay salary values");
	$('#paysal').addClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstand').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	 
	else if(precarfor=== 'null' || precarfor === '' || precarfor === null)
	{
alert("Check previous month carried amount values");
$('#precarfor').addClass('green-border');
$('#paysal').removeClass('green-border');
$('#finsal').removeClass('green-border');
$('#amttored').removeClass('green-border');
$('#totadamt').removeClass('green-border');
$('#totadcount').removeClass('green-border');
$('#pfamt').removeClass('green-border');
$('#subtot').removeClass('green-border');
$('#perstand').removeClass('green-border');
$('#totalstand').removeClass('green-border');
$('#totday').removeClass('green-border');
$('#sastandemplist').removeClass('green-border');
$('#udatevalue').removeClass('green-border');
return false;
		}
	 
	 
	 else if(thismonthcarfor=== 'null' || thismonthcarfor === '' || thismonthcarfor === null)
		{
	alert("Check this month carried for values");
	$('#carryfor').addClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstand').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
	 
	 else if(premthsalhol=== 'null' || premthsalhol === '' || premthsalhol === null)
		{
	alert("Check this previous month hold salary amount values");
	$('#holdsalamt').addClass('green-border');
	$('#carryfor').removeClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstand').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
	 else if(grandsal=== 'null' || grandsal === '' || grandsal === null)
		{
	alert("Check grand total values");
	$('#grdsal').addClass('green-border');
	$('#holdsalamt').removeClass('green-border');
	$('#carryfor').removeClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstand').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
/*
 * else if(topaysal=== 'null' || topaysal === '' || topaysal === null) {
 * alert("Check these values"); $('#topaysal').addClass('green-border');
 * $('#paysal').removeClass('green-border');
 * $('#finsal').removeClass('green-border');
 * $('#amttored').removeClass('green-border');
 * $('#totadamt').removeClass('green-border');
 * $('#totadcount').removeClass('green-border');
 * $('#pfamt').removeClass('green-border');
 * $('#subtot').removeClass('green-border');
 * $('#perkg').removeClass('green-border');
 * $('#finkg').removeClass('green-border');
 * $('#retkg').removeClass('green-border');
 * $('#totalkg').removeClass('green-border');
 * $('#totday').removeClass('green-border');
 * $('#kgemplist').removeClass('green-border');
 * $('#udatevalue').removeClass('green-border'); return false; }
 */
	 
	/*
	 * else if(salbal=== 'null' || salbal === '' || salbal === null) {
	 * alert("Check the amout what you entered");
	 * $('#paysalbal').addClass('green-border');
	 * $('#paysal').removeClass('green-border');
	 * //$('#topaysal').removeClass('green-border');
	 * $('#finsal').removeClass('green-border');
	 * $('#amttored').removeClass('green-border');
	 * $('#totadamt').removeClass('green-border');
	 * $('#totadcount').removeClass('green-border');
	 * $('#pfamt').removeClass('green-border');
	 * $('#subtot').removeClass('green-border');
	 * $('#perkg').removeClass('green-border');
	 * $('#finkg').removeClass('green-border');
	 * $('#retkg').removeClass('green-border');
	 * $('#totalkg').removeClass('green-border');
	 * $('#totday').removeClass('green-border');
	 * $('#kgemplist').removeClass('green-border');
	 * $('#udatevalue').removeClass('green-border'); return false; }
	 */

	/*
	 * else if(salstatus=== 'null' || salstatus === '' || salstatus === null) {
	 * alert("Refresh the whole page");
	 * $('#topaysal').removeClass('green-border');
	 * $('#emppaysalstatus').addClass('green-border');
	 * $('#paysalbal').removeClass('green-border');
	 * $('#paysal').removeClass('green-border');
	 * $('#finsal').removeClass('green-border');
	 * $('#amttored').removeClass('green-border');
	 * $('#totadamt').removeClass('green-border');
	 * $('#totadcount').removeClass('green-border');
	 * $('#pfamt').removeClass('green-border');
	 * $('#subtot').removeClass('green-border');
	 * $('#perkg').removeClass('green-border');
	 * $('#finkg').removeClass('green-border');
	 * $('#retkg').removeClass('green-border');
	 * $('#totalkg').removeClass('green-border');
	 * $('#totday').removeClass('green-border');
	 * $('#kgemplist').removeClass('green-border');
	 * $('#udatevalue').removeClass('green-border'); return false; }
	 */
	else
		{
		$('#grdsal').removeClass('green-border');
		$('#carryfor').removeClass('green-border');
		$('#precarfor').removeClass('green-border');
		$('#holdsalamt').removeClass('green-border');
		// $('#topaysal').removeClass('green-border');
		// $('#emppaysalstatus').removeClass('green-border');
		// $('#paysalbal').removeClass('green-border');
		$('#paysal').removeClass('green-border');
		$('#finsal').removeClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
		$('#pfamt').removeClass('green-border');
		$('#subtot').removeClass('green-border');
		$('#perstand').removeClass('green-border');
		$('#totalstand').removeClass('green-border');
		$('#totday').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		$.ajax({
		    type:"POST",
		     url:"AddSalarytoBDEMP",
		     async: false,
		     data: "datevalue="+datevalue+"&empid="+empid+"&totaldays="+totaldays+"&totalstand="+totalstand
		     +"&amountperstand="+amountperstand+"&subtotal="+subtotal
		     +"&epfamout="+epfamout+"&totadvancecount="+totadvancecount+"&totaladvanceamt="+totaladvanceamt
		     +"&amttored="+amttored+"&finalsalary="+paysal+"&premthsalhol="+premthsalhol+
		     "&precarfor="+precarfor+"&thismonthcarfor="+thismonthcarfor+"&grandsal="+grandsal+"&statusfix="+statusfix,
		      success: function(data){
		      $('.content-wrapper').html(data);
		}
		});
		
		}
		}
	 
}

// Add to carry forward button
function bdaddcarryforward()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#sastandemplist').val();
	let totaldays=$('#totday').val();
	let totalstand=$('#totalstand').val();
	let amountperstand=$('#perstand').val();
	let subtotal=$('#subtot').val();
	let epfamout=$('#pfamt').val();
	let totadvancecount=$('#totadcount').val();
	let totaladvanceamt=$('#totadamt').val();
	let amttored=$('#amttored').val();
	let precarfor=$('#precarfor').val();
	let finalsalary=$('#finsal').val();
	let thismonthcarfor=finalsalary;

	let premthsalhol=$('#holdsalamt').val();
	// let paysal=$('#paysal').val();
	// let topaysal=$('#topaysal').val();
	// let salbal=$('#paysalbal').val();
	// let salstatus=$('#emppaysalstatus').val();
	let paysal='0';
	let grandsal='0';
	// let topaysal='0';
	// let salbal='0';
	// let salstatus='COMPLETE';
	let statusfix="active";
	
	// set to amt reduced else condition in ajax
	let tmcarfor=parseInt(thismonthcarfor);
	let resultx =  Math.abs(tmcarfor);
	if(tmcarfor>0)
		{
		alert("Watch carefully...! this is perfect for Salary Calculation");
		return false;
		}
	else
		{
		
		let thismthcarfor=$('#nextmthcarryfor').val();
		let finalpaysalary=$('#amttoadd').val();
		grandsal=finalpaysalary
		/*
		 * alert("this is else part");
		 * 
		 * //let thismonthcarfor=$('#carryfor').val();
		 * 
		 * //let grandsal=$('#grdsal').val();
		 */	
	 if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
		alert("Check date values");
		$('#udatevalue').addClass('green-border');
		$("#udatevalue").fadeIn("slow");
		return false;
		}
	 else if(empid === 'null' || empid === '' || empid === null|| empid===0)
		{
		alert("Check Employee values");
		$('#sastandemplist').addClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 
	 else if(totaldays === 'null' || totaldays === '' || totaldays === null)
		{
		alert("Check total value values");
		$('#totday').addClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 else if(totalstand === 'null' || totalstand === '' || totalstand === null)
		{
	alert("Check total kg values");
	$('#totalstand').removeClass('green-border');
	$('#totday').addClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}


	else if(amountperstand=== 'null' || amountperstand === '' || amountperstand === null)
		{
	alert("Check amount per kg values");
	$('#perstnd').addClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(subtotal=== 'null' || subtotal === '' || subtotal === null)
		{
	alert("Check sub total values");
	$('#subtot').addClass('green-border');
	$('#perstnd').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(epfamout=== 'null' || epfamout === '' || epfamout === null)
		{
	alert("Check pf amount values");
	$('#pfamt').addClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstnd').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(totadvancecount=== 'null' || totadvancecount === '' || totadvancecount === null)
		{
	alert("Check total advance count values");
	$('#totadcount').addClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perkg').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(totaladvanceamt=== 'null' || totaladvanceamt === '' || totaladvanceamt === null)
		{
	alert("Check total advance amount values");
	$('#totadamt').addClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstnd').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}


	else if(amttored=== 'null' || amttored === '' || amttored === null)
		{
	alert("Check amount to reduced values");
	$('#amttored').addClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstnd').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(finalsalary=== 'null' || finalsalary === '' || finalsalary === null)
		{
	alert("Check final salary values");
	$('#finsal').addClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstnd').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(paysal=== 'null' || paysal === '' || paysal === null)
		{
	alert("Check pay salary values");
	$('#paysal').addClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstnd').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	 
	else if(precarfor=== 'null' || precarfor === '' || precarfor === null)
	{
alert("Check previous month carry forward values");
$('#precarfor').addClass('green-border');
$('#paysal').removeClass('green-border');
$('#finsal').removeClass('green-border');
$('#amttored').removeClass('green-border');
$('#totadamt').removeClass('green-border');
$('#totadcount').removeClass('green-border');
$('#pfamt').removeClass('green-border');
$('#subtot').removeClass('green-border');
$('#perstnd').removeClass('green-border');
$('#totalstand').removeClass('green-border');
$('#totday').removeClass('green-border');
$('#sastandemplist').removeClass('green-border');
$('#udatevalue').removeClass('green-border');
return false;
		}
	 
		
		else if(thismthcarfor=== 'null' || thismthcarfor === '' || thismthcarfor === null)
		{
	alert("Enter how much amount you need give salary values");
	$('#amttoadd').addClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstnd').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
		 else if(premthsalhol=== 'null' || premthsalhol === '' || premthsalhol === null)
			{
			 
			 alert("Check this previous month hold salary amount values");
			 $('#holdsalamt').addClass('green-border');
			$('#amttoadd').removeClass('green-border');
			$('#precarfor').removeClass('green-border');
			$('#paysal').removeClass('green-border');
			$('#finsal').removeClass('green-border');
			$('#amttored').removeClass('green-border');
			$('#totadamt').removeClass('green-border');
			$('#totadcount').removeClass('green-border');
			$('#pfamt').removeClass('green-border');
			$('#subtot').removeClass('green-border');
			$('#perstnd').removeClass('green-border');
			$('#totalstand').removeClass('green-border');
			$('#totday').removeClass('green-border');
			$('#sastandemplist').removeClass('green-border');
			$('#udatevalue').removeClass('green-border');
			return false;
					}
		
		else if(finalpaysalary=== 'null' || finalpaysalary === '' || finalpaysalary === null)
		{
	alert("Enter how much amount you need give salary values");
	$('#holdsalamt').removeClass('green-border');
	$('#amttoadd').addClass('green-border');
	$('#precarfor').removeClass('green-border');
	$('#paysal').removeClass('green-border');
	$('#finsal').removeClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
	$('#pfamt').removeClass('green-border');
	$('#subtot').removeClass('green-border');
	$('#perstnd').removeClass('green-border');
	$('#totalstand').removeClass('green-border');
	$('#totday').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
		
	else
		{
		$('#amttoadd').removeClass('green-border');
		$('#grdsal').removeClass('green-border');
		$('#carryfor').removeClass('green-border');
		$('#precarfor').removeClass('green-border');
		$('#paysal').removeClass('green-border');
		$('#finsal').removeClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
		$('#pfamt').removeClass('green-border');
		$('#subtot').removeClass('green-border');
		$('#perstand').removeClass('green-border');
		$('#finstand').removeClass('green-border');
		$('#totalstand').removeClass('green-border');
		$('#totday').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		$.ajax({
		    type:"POST",
		     url:"AddSalarytoBDEMP",
		     async: false,
		     data: "datevalue="+datevalue+"&empid="+empid+"&totaldays="+totaldays+"&totalstand="+totalstand
		     +"&amountperstand="+amountperstand+"&subtotal="+subtotal
		     +"&epfamout="+epfamout+"&totadvancecount="+totadvancecount+"&totaladvanceamt="+totaladvanceamt
		     +"&amttored="+amttored+"&finalsalary="+paysal+
		     "&precarfor="+precarfor+"&thismonthcarfor="+thismthcarfor+"&premthsalhol="+premthsalhol
		     +"&grandsal="+grandsal+"&statusfix="+statusfix,
		      success: function(data){
		      $('.content-wrapper').html(data);
		}
		});
		
		}
		}
}

// add BD employee to Hold Type
$(document).ready(function(){
	  $("#bdempholdsal").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "bdempsetholdforsal.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function setbdempsalhold(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	
	$('#grdsal').remove();
	$('.grdsal').remove();
	
	$('#statusvalue').remove();
	$('.statusvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();

	$('.hiddensalid').remove();
	$('#hiddensalid').remove();
	
	$('#statusvalue, .statusvalue').find('label').remove();
	$('#grdsal, .grdsal').find('label').remove();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetBDEmpDateSalaryInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#grdsal').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#kgemplist').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary Value</label><input class="form-control p-0" type="text" disabled="disabled" id="grdsal" name="grdsal" style="color:red;font-size:30px;font-weight:bold;" value="'+element.hsempgrandtotalsal+'"/></div>')
              $('#grdsal').after('<div class="form-group p-0 statusvalue"><label for="statusvalue">Set Salary Status</label><select class="form-control" id="statusvalue" name="statusvalue"><option value="">Select value</option><option value="hold">Hold</option></select></div>')
              $('#statusvalue').after('<div class="form-group p-0 hiddensalid"><input class="form-control p-0" type="hidden" id="hiddensalid" name="hiddensalid" value="'+element.hsempsalid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="data:image/jpeg;base64,'+element.hsempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#grdsal').append('error')
              	               }
          });
	}
	
	}
// for binding department
function setbdholdsalary()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#kgemplist').val();
	let salid=$(':hidden#hiddensalid').val();
	let grandtotsal=$('#grdsal').val();
	let salstatus=$('#statusvalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
		}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#kgemplist').addClass('green-border');
		  alert("Select Proper Employee");
		}
		else if(salid === 'null' || salid === '' || salid === null || salid===0)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
		
		  alert("Refresh the page and try again");
		}
	
		else if(grandtotsal === 'null' || grandtotsal === '' || grandtotsal === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').addClass('green-border');
				alert("Refresh the page and try again");
		}
		else if(salstatus === 'null' || salstatus === '' || salstatus === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').removeClass('green-border');
				$('#statusvalue').addClass('green-border');
				alert("Select Proper Salary status");
	}
		else{
			
			  dataString1="datevalue="+datevalue+"&empid="+empid+"&salid="+salid+"&grandtotsal="+grandtotsal+"&salstatus="+salstatus;
			  $.ajax({
		       type:"POST",
		        url:"AddBdEmpSalHold",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#statusvalue").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

// LABD Hold salary to be released
$(document).ready(function(){
	  $("#bdholdsalrel").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "bdholdsalrel.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getbdempidholdsal()
{
	let datevalue=$('#udatevalue').val();
	let statis='hold';
$(document).ready(function() {
	$('#sakgemplist').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "BDEmpHoldSalList?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.hsalempid+'">'+element.hsalempcode+"-->"+element.hsalempname+'</option>';
		 	                  });
		 	                  $('#sakgemplist').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#sakgemplist').append('<option value="">No Values</option>');
		                        	               }
		                    });
		});
}

function getbdholdsalempdetail(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	
	$('#grdsal').remove();
	$('.grdsal').remove();
	
	$('#statusvalue').remove();
	$('.statusvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();

	$('.hiddensalid').remove();
	$('#hiddensalid').remove();
	
	$('#statusvalue, .statusvalue').find('label').remove();
	$('#grdsal, .grdsal').find('label').remove();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetBDEmpDateSalaryInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#grdsal').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#sakgemplist').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary Value</label><input class="form-control p-0" type="text" disabled="disabled" id="grdsal" name="grdsal" style="color:red;font-size:30px;font-weight:bold;" value="'+element.hsempgrandtotalsal+'"/></div>')
              $('#grdsal').after('<div class="form-group p-0 statusvalue"><label for="statusvalue">Set Salary Status</label><select class="form-control" id="statusvalue" name="statusvalue"><option value="">Select value</option><option value="released">Released</option></select></div>')
              $('#statusvalue').after('<div class="form-group p-0 hiddensalid"><input class="form-control p-0" type="hidden" id="hiddensalid" name="hiddensalid" value="'+element.hsempsalid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="data:image/jpeg;base64,'+element.hsempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#grdsal').append('error')
              	               }
          });
	}
	
	}

function setbdholdsaltorel()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#sakgemplist').val();
	let salid=$(':hidden#hiddensalid').val();
	let grandtotsal=$('#grdsal').val();
	let salstatus=$('#statusvalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
		}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#sakgemplist').addClass('green-border');
		  alert("Select Proper Employee");
		}
		else if(salid === 'null' || salid === '' || salid === null || salid===0)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
		
		  alert("Refresh the page and try again");
		}
	
		else if(grandtotsal === 'null' || grandtotsal === '' || grandtotsal === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').addClass('green-border');
				alert("Refresh the page and try again");
		}
		else if(salstatus === 'null' || salstatus === '' || salstatus === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').removeClass('green-border');
				$('#statusvalue').addClass('green-border');
				alert("Select Proper Salary status");
	}
		else{
			
			  dataString1="datevalue="+datevalue+"&empid="+empid+"&salid="+salid+"&grandtotsal="+grandtotsal+"&salstatus="+salstatus;
			  $.ajax({
		       type:"POST",
		        url:"BdEmpSalHoldtoRelease",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#statusvalue").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

// get BD Salary Details
$(document).ready(function(){
	  $("#getbdsalreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empbdsalaryhistory.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}
});
});
});

// get date based bd salary list
function getbdsaldata()
{
	let udatevalue=$('#udatevalue').val();
		
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"empbdsalaryhistory.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

// get bd Salary bank Details
$(document).ready(function(){
	  $("#getbdsalarybankreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "bdempsalarybankreport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}
});
});
});

// get date based salary list
function getbdsalarybankdetails()
{
	let udatevalue=$('#udatevalue').val();
		
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"bdempsalarybankreport.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

// Technical team attendance
$(document).ready(function(){
	  $("#ttattendance").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "ttaddattendance.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getselevalues()
{
	let udatevalue=$('#udatevalue').val();
	let sessionid=$('#atsess').val();
	let sessiontext=$('#atsess>option:selected').text();
	
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else if(sessionid === 'null' || sessionid === '' || sessionid === null)
  		{
  				
  		$('#atsess').addClass('green-border');
  		$('#udatevalue').removeClass('green-border');
  		  alert("Select Proper Attendance session");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  			$('#atsess').removeClass('green-border');
  			dataString="getdatevaluefromform="+udatevalue+"&sessionid="+sessionid+"&sessiontext="+sessiontext;
  					$.ajax({
  						        type:"POST",
  						        url:"ttaddattendance.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

function getunlistempidsessionbased()
{
	// let datevalue=$('#udatevalue').val();
	let datevalue=$(':hidden#hiddendate').val();
	let sessionid=$(':hidden#hiddensessionid').val();
	let statis='active';
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
				
		$('#udatevalue').addClass('green-border');
		  alert("Select proper date and click set button");
				}
	else if(sessionid === 'null' || sessionid === '' || sessionid === null)
		{
		
		$('#atsess').addClass('green-border');
  		$('#udatevalue').removeClass('green-border');
  		  alert("Select Proper Attendance session");
		}
	
	else{
	$('#empbulkid').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "TTEmpIDSessionBased?datevalue="+datevalue+"&statusvalue="+statis+"&sessionid="+sessionid,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.quempid+'">'+element.quempcode+"-->"+element.quempname+'</option>';
		 	                  });
		 	                  $('#empbulkid').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#empbulkid').append('<option value="">No Values</option>');
		                        	               }
		                    });
	}
}

function addttattendance()
{
	let datevalue=$(':hidden#hiddendate').val();
	let atsid=$('#hiddensessionid').val();
	let empid=$('#empbulkid').val();
	let attendance=$('#attendance').val();
	let sessiontext=$(':hidden#hiddensessiontext').val();
	let reason=$('#reason').val();
	//alert(reason);

	if(datevalue==='null' || datevalue===''||datevalue===null)
	  {                                         
	  alert("Select proper date");
	  $('#udatevalue').addClass('green-border');
	  return false;
	  }
	
	else if(empid==='null' || empid===''||empid===null || empid===0)
	  {
	  alert("Select proper employee");
	  $('#udatevalue').removeClass('green-border');
	  $('#empbulkid').addClass('green-border');
	  return false;
	  }
	
	else if(atsid==='null' || atsid===''||atsid===null || atsid===0)
	  {
	  alert("Select proper employee");
	  $('#udatevalue').removeClass('green-border');
	  $('#empbulkid').removeClass('green-border');
	  $('#atsess').addClass('green-border');
	  return false;
	  }
	
	else if(attendance==='null' || attendance===''||attendance===null)
		{
		 alert("Select proper attendance");
		  $('#empbulkid').removeClass('green-border');
		  $('#udatevalue').removeClass('green-border');
		  $('#atsess').removeClass('green-border');
		  $('#attendance').addClass('green-border');
		  return false;
		}
	else if(attendance==='absent' && reason==='' || attendance==='null' ||  attendance===null)
		{
		alert("Enter proper reason");
		  $('#empbulkid').removeClass('green-border');
		  $('#udatevalue').removeClass('green-border');
		  $('#atsess').removeClass('green-border');
		  $('#reason').addClass('green-border');
		}
	else
		{
		$('#empbulkid').removeClass('green-border');
		  $('#udatevalue').removeClass('green-border');
		  $('#atsess').removeClass('green-border');
		  $('#attendance').removeClass('green-border');
		  
		  var dataString="empid="+empid+"&atsid="+atsid+"&datevalue="+datevalue+"&attendance="+attendance+"&sessiontext="+sessiontext+"&reason="+reason;
		  $.ajax({
	     type:"POST",
	      url:"AddTTAttendance",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}

// update TT Attendance Value
$(document).ready(function(){
	  $("#updateattendance").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "updatettattendance.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getttempatteninfo(empid)
{
	let datevalue=$('#udatevalue').val();
	let atsid=$('#atsess').val();
	let empidvalue=empid;
	$('#getvalue').remove();
	$('#oldatten').remove();
	$('#curattenvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();
	$('.oldatten').remove();
	
	$('.curkgvalue').remove();
	$('.hiddenatid').remove();
	$('#hiddenatid').remove();
	$('#oldatten, .oldatten').find('label').remove();
	$('#curattenvalue, .curattenvalue').find('label').remove();
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetTTEmpAttenInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue,atsid:atsid},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#oldatten').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#standempid').after('<div class="form-group p-0 oldatten"><label for="oldatten">Old Attendace Value</label><input class="form-control p-0" type="text" disabled="disabled" id="oldatten" name="oldatten" value="'+element.ttoldatten+'"/></div>')
              $('#oldatten').after('<div class="form-group p-0 curattenvalue"><label for="curattenvalue">Current Attendance</label><select class="form-control" id="curattenvalue" name="curattenvalue"><option value="">Select Any One</option><option value="present">Present</option><option value="absent">Absent</option><option value="ot">OT</option></select></div>')
              $('#curattenvalue').after('<div class="form-group p-0 hiddenatid"><input class="form-control p-0" type="hidden" id="hiddenatid" name="hiddenatid" value="'+element.ttatid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.ttemphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
            });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#oldatten').append('error')
              	               }
          });
	}
	
	}

function updatettempattendance()
{
		let curattenvalue=$('#curattenvalue').val();
	let empid=$('#standempid').val();
	let ttatid=$(':hidden#hiddenatid').val();
	let datevalue=$('#udatevalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#standempid').addClass('green-border');
		  alert("Select Proper Employee");
	}
		else if(curattenvalue === 'null' || curattenvalue === '' || curattenvalue === null)
	{
			$('#udatevalue').removeClass('green-border');
			$('#standempid').removeClass('green-border');
			$('#curattenvalue').addClass('green-border');
	  alert("Select proper attendance");
}
	
		else if(ttatid === 'null' || ttatid === '' || ttatid === null || ttatid ===0)
		{
				$('#udatevalue').addClass('green-border');
				$('#standempid').addClass('green-border');
		$('#hiddenatid').addClass('green-border');
		  alert("Refresh the page and try again");
	}
		else{
			
			  dataString1="ttatid="+ttatid+"&curattenvalue="+curattenvalue;
			  $.ajax({
		       type:"POST",
		        url:"UpdateTTAttendance",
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

// Single date attendance session report
$(document).ready(function(){
	  $("#ttdatesessreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"ttsinglesessionreport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// date wise report
function viewttdatewreport()
{
$(document).ready(function() {
	    let datevalue=$('#datereport').val();
	    let sessionid=$('#atsess').val();
	    let sessionvalue=$("#atsess>option:selected").text();
	    if(datevalue==='null' || datevalue===''||datevalue===null)
		  {
		  alert("Choose proper date");
		  $('#datereport').addClass('green-border');
		  $("#datereport").fadeIn("slow");
		return false;
		  }
	    else if(sessionvalue==='null' || sessionvalue===''||sessionvalue===null)
		  {
		  alert("Choose proper session");
		  $('#atsess').addClass('green-border');
		  $("#atsess").fadeIn("slow");
		return false;
		  }
	    else
	    	{
	    	  $('#datereport').removeClass('green-border');
	    	  $('#atsess').removeClass('green-border');
	    $.ajax({
	    	url:"ttsinglesessionreport.jsp?datevalue="+datevalue+"&atsess="+sessionvalue+"&sessionid="+sessionid, 
	    	type:"post",
	    	data:"datevalue="+datevalue+"&atsess="+sessionvalue+"&sessionid="+sessionid,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}



// Single date attendance session report
$(document).ready(function(){
	  $("#ttdatedatereport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"ttsingledatereport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// Single date wise report
function viewttsdatewreport()
{
$(document).ready(function() {
	    let datevalue=$('#datereport').val();
	   /*
		 * let sessionid=$('#atsess').val(); let
		 * sessionvalue=$("#atsess>option:selected").text();
		 */
	    if(datevalue==='null' || datevalue===''||datevalue===null)
		  {
		  alert("Choose proper date");
		  $('#datereport').addClass('green-border');
		  $("#datereport").fadeIn("slow");
		return false;
		  }
	   /*
		 * else if(sessionvalue==='null' ||
		 * sessionvalue===''||sessionvalue===null) { alert("Choose proper
		 * session"); $('#atsess').addClass('green-border');
		 * $("#atsess").fadeIn("slow"); return false; }
		 */
	    else
	    	{
	    	  $('#datereport').removeClass('green-border');
	    	 // $('#atsess').removeClass('green-border');
	    $.ajax({
	    	url:"ttsingledatereport.jsp?datevalue="+datevalue, 
	    	type:"post",
	    	data:"datevalue="+datevalue,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

// Single date attendance session report
$(document).ready(function(){
	  $("#ttdaterangreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"ttdaterangereport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// pf amount
$(document).ready(function(){
	  $("#insamount").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "insamountfixing.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// add insurance amount
function addinsamount()
{
	let insamt=$('#insamountvalue').val();
	let fixingdate=$('#fixingdate').val();
	if(insamt === 'null' || insamt === '' || insamt === null)
	{
		$('#insamount').addClass('green-border');
		alert("Enter Insurance Amount");
	}
		else if(fixingdate === 'null' || fixingdate === '' || fixingdate === null)
		{
				$('#insamount').removeClass('green-border');
				$('#fixingdate').addClass('green-border');
				alert("Enter Fixing Date");
		}
		else{
			$('#insamount').removeClass('green-border');
			$('#fixingdate').removeClass('green-border');
			dataString1="insamt="+insamt+"&fixingdate="+fixingdate;
			  $.ajax({
		      type:"POST",
		      url:"AddInsAmountFixing",
		      async: false,
		      data: dataString1,
		          success: function(data){
		        		       $('.content-wrapper').html(data);
		   }
		 });
		}
}

// update insamount details
$(document).ready(function(){
	
	$(".editinsamt").click(function(){
		/* $("#updatepfamt-modal").modal("show") */
	var gpfid=$(this).attr('id'); 
		
	$.ajax({
	url:"insamountfixing.jsp?gpfid="+gpfid,
	type:"post",
	data:"gpfid="+gpfid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// update pf amount
function updateinsamount()
{
	let empinsid=$(':hidden#upfid').val();
	let status=$('#uselectstatus').val();
	if(status === 'null' || status === '' || status === null)
	{
		$('#uselectstatus').addClass('green-border');
		alert("Select Insurance amount status");
	}
	else
	{
		$('#uselectstatus').removeClass('green-border');
		dataString1="status="+status+"&empinsid="+empinsid;
		  $.ajax({
	      type:"POST",
	      url:"UpdateInsAmountFixing",
	      async: false,
	      data: dataString1,
	          success: function(data){
	        	$('.content-wrapper').html(data);
	   }
	 });
	}
}

// Delete pf amount
function deleteinsamt(id) {

    if (confirm("Are you sure?, Do you want to delete this amount?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteInsAmountFixing",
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

// add employee to Insurance type
$(document).ready(function(){
	  $("#addempinsamt").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "addemptoinsurance.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// SAVE Emp pf Type INTO database
function addempinstype()
{
  var empinsid=$('#insamttype').val();
   var empid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	empid.push($(this).val());
	    });
	/*
	 * var kgvalue = []; $.each($("input[name='kgvalue']"), function(){
	 * kgvalue.push($(this).val()); }); let saltype=$('#saltype').val();
	 */
	    
  let length=empid.length;
  
  if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
		alert("Check these values Select these fields");
		$('#studenttable').addClass('green-border');
		 
		$("#selcardbody").fadeIn("slow");
		return false;
		}
  
  else if(empinsid === 'null' || empinsid === '' || empinsid === null)
	{
	alert("Select Proper amount in insurance type");
	$('#insamttype').addClass('green-border');
	$('#studenttable').removeClass('green-border');
	$("#selcardbody").fadeIn("slow");
	return false;
	}
  else if(length === 'null' || length === '' || length===null || length == 0)
  {
  	$('#selcardbody').removeClass('green-border');
  alert("select proper employees into checkbox");
	$('#studenttable').addClass('green-border');
  return false;
  }
  
/*
 * else if(saltype==='null' || saltype===''||saltype===null) { alert("Select
 * proper Salary Type"); $('#studenttable').removeClass('green-border');
 * $('#saltype').addClass('green-border'); $("#saltype").fadeIn("slow"); }
 */

  else{
  	$('#studenttable').removeClass('green-border');
  	$('#studenttable').removeClass('green-border');
 
	   var dataString="empid="+empid+"&empinsid="+empinsid;
	  $.ajax({
     type:"POST",
      url:"AddEmpInsType",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
  }
}

// Employee Insurance Details
$(document).ready(function(){
	  $("#insemplist").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "empinsdetails.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// single employee insurance delete
function deleteinsemptype(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteEmpInsType",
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

/* Voucher Generation */

// Employee Advance Voucher
$(document).ready(function(){
	  $("#advancevoucher").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "advancevoucher.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getonthatdayadvancedetails()
{
	let udatevalue=$('#udatevalue').val();
	
	
	
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"advancevoucher.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}


// Employee Advance Voucher
$(document).ready(function(){
	  $("#pfvoucher").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "pfvoucher.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function pfdetailvoucher()
{
	let udatevalue=$('#udatevalue').val();
	
	if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"pfvoucher.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

// Employee Advance Voucher
$(document).ready(function(){
	  $("#insurancevoucher").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "insurancevoucher.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function insdetailvoucher()
{
	let udatevalue=$('#udatevalue').val();
	
	if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"insurancevoucher.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

// Employee salary Voucher
$(document).ready(function(){
	  $("#salaryvoucher").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "salaryvoucher.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// get date based salary list for voucher details
function getsalaryvoucherdetails()
{
	let udatevalue=$('#udatevalue').val();
		
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"salaryvoucher.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

function viewttsdaterangereport()
{
$(document).ready(function() {
	    let startdate=$('#datereport1').val();
	    let enddate=$('#datereport2').val();
	   
	    if(startdate==='null' || startdate===''||startdate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport1').addClass('green-border');
		  $("#datereport1").fadeIn("slow");
		return false;
		  }
	    else if(enddate==='null' || enddate===''||enddate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport2').addClass('green-border');
		  $("#datereport2   ").fadeIn("slow");
		return false;
		  }
	    
	    else
	    	{
	    	  $('#datereport1').removeClass('green-border');
	    	  $('#datereport2').removeClass('green-border');
	    	 
	    $.ajax({
	    	url:"ttdaterangereport.jsp?startdate="+startdate+"&enddate="+enddate, 
	    	type:"post",
	    	data:"startdate="+startdate+"&enddate="+enddate,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

// Technical Team Salary fix
$(document).ready(function(){
	  $("#fixttsalaryamount").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "ttempsalamtfixing.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addsalamount()
{
	let salamount=$('#salamount').val();
	// let fixingdate=$('#fixingdate').val();
	if(salamount === 'null' || salamount === '' || salamount === null)
	{
		$('#salamount').addClass('green-border');
		alert("Enter Salary Amount");
	}
	/*
	 * else if(fixingdate === 'null' || fixingdate === '' || fixingdate ===
	 * null) { $('#standamt').removeClass('green-border');
	 * $('#fixingdate').addClass('green-border'); alert("Enter Fixing Date"); }
	 */
		else{
			$('#standamt').removeClass('green-border');
			// $('#fixingdate').removeClass('green-border');
			dataString1="salamount="+salamount;
			  $.ajax({
		      type:"POST",
		      url:"AddSalAmount",
		      async: false,
		      data: dataString1,
		          success: function(data){
		        $('.content-wrapper').html(data);
		   }
		 });
		}
}

function updatesalamount()
{
	let upstandpriid=$(':hidden#upstandpriid').val();
	let getsalamount=$('#getsalamount').val();
	// alert(getsalamount);
	if(getsalamount === 'null' || getsalamount === '' || getsalamount === null)
	{
		$('#getsalamount').addClass('green-border');
		alert("Enter Proper Amount");
	}
	else
	{
		$('#getsalamount').removeClass('green-border');
		dataString1="getsalamount="+getsalamount+"&upstandpriid="+upstandpriid;
		  $.ajax({
	      type:"POST",
	      url:"UpdateTTEmpSal",
	      async: false,
	      data: dataString1,
	          success: function(data){
	        	$('.content-wrapper').html(data);
	   }
	 });
	}
}

// update kg price details
$(document).ready(function(){
	
	$(".editsalamt").click(function(){
		/* $("#updatekgamt-modal").modal("show") */
	var upstandpriid=$(this).attr('id'); 
		
	$.ajax({
	url:"ttempsalamtfixing.jsp?salamoutid="+upstandpriid,
	type:"post",
	data:"salamoutid="+upstandpriid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// add employee to technical team salary fix
$(document).ready(function(){
	  $("#addemptosalary").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "addttemptosalary.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});


function addempsalamounttype()
{
  var standprid=$('#standamttype').val();
  
  var empid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	empid.push($(this).val());
	    });
	/*
	 * var kgvalue = []; $.each($("input[name='kgvalue']"), function(){
	 * kgvalue.push($(this).val()); }); let saltype=$('#saltype').val();
	 */
	    
  let length=empid.length;
  
  if(empid === 'null' || empid === '' || empid === null|| empid===0)
		{
		alert("Check these values and Select these fields");
		$('#studenttable').addClass('green-border');
		 
		$("#selcardbody").fadeIn("slow");
		return false;
		}
  
  else if(standprid === 'null' || standprid === '' || standprid === null)
	{
	alert("Choose proper amount values in Stand Price");
	$('#standamttype').addClass('green-border');
	$('#studenttable').removeClass('green-border');
	$("#selcardbody").fadeIn("slow");
	return false;
	}
  else if(length === 'null' || length === '' || length===null || length == 0)
  {
  	$('#selcardbody').removeClass('green-border');
  alert("select proper employees into checkbox");
	$('#studenttable').addClass('green-border');
  return false;
  }
  
/*
 * else if(saltype==='null' || saltype===''||saltype===null) { alert("Select
 * proper Salary Type"); $('#studenttable').removeClass('green-border');
 * $('#saltype').addClass('green-border'); $("#saltype").fadeIn("slow"); }
 */

  else{
  	$('#studenttable').removeClass('green-border');
  	$('#standamttype').removeClass('green-border');
 
	   var dataString="empid="+empid+"&standprid="+standprid;
	  $.ajax({
     type:"POST",
      url:"AddEmpSalAmountType",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
  }
}

$(document).ready(function(){
	  $("#empsalamtdetails").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "ttempsalaryamountdetails.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

$(document).ready(function(){
	$(".upsalamtdetails").click(function(){
	var getempprid=$(this).attr('id'); 
	
	let status="active";
	$.ajax({
	url:"ttempsalaryamountdetails.jsp?getempprid="+getempprid,
	type:"post",
	data:"getempprid="+getempprid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});


function updateempsalamt()
{
	let ugetempprid=$(':hidden#ugetempprid').val();
	let standamttype=$('#standamttype').val();
	let ustatus=$('#uselectstatus').val();
	
	if(ustatus === 'null' || ustatus === '' || ustatus === null)
	{
	$('#uselectstatus').addClass('green-border');
	  alert("Select proper status");
	
	}
	else if(standamttype === 'null' || standamttype === '' || standamttype === null)
	{
		$('#uselectstatus').removeClass('green-border');
		$('#ugetempprid').removeClass('green-border');
		$('#standamttype').addClass('green-border');
		
	  alert("Choose Proper Salary amount");
}
	else if(ugetempprid === 'null' || ugetempprid === '' || ugetempprid === null)
		{
			$('#uselectstatus').removeClass('green-border');
			$('#ugetempprid').removeClass('green-border');
			$('#standamttype').removeClass('green-border');
		  alert("Refresh the whole page and try again");
	}
	else{
			$('#uselectstatus').removeClass('green-border');
			$('#hemppfid').removeClass('green-border');
			  dataString1="ugetempprid="+ugetempprid+"&standpriid="+standamttype+"&ustatus="+ustatus;
			  $.ajax({
		       type:"POST",
		        url:"UpdateEmpSalAmountType",
		        async: false,
		        data: dataString1,
		            success: function(data){
		        	isFormValid1=data;
		        	/* $("#updateyearbtn").attr("disabled", true); */
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}


$(document).ready(function(){
	  $("#ttempsalfix").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "ttempsalfix.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getttempidnotsal()
{
	let datevalue=$('#udatevalue').val();
	let statis='active';
$(document).ready(function() {
	$('#sastandemplist').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "TTEmpSalList?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.bdsalempid+'">'+element.bdsalempcode+"-->"+element.bdsalempname+'</option>';
		 	                  });
		 	                  $('#sastandemplist').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#sastandemplist').append('<option value="">No Values</option>');
		                        	               }
		                    });
		});
}

function ttsalarycalculated(empid)
{
	let datevalue=$('#udatevalue').val();
let empidvalue=empid;
$('#amttoadd').remove();
$('.amttoadd').remove();

$('#empohoto').remove();
$('.empohoto').remove();
$('#empdoj').remove();
$('.empdoj').remove();

$('#empdep').remove();
$('.empdep').remove();

$('#fixsal').remove();
$('.fixsal').remove();

$('#perdaysal').remove();
$('.perdaysal').remove();

$('#totmrg').remove();
$('.totmrg').remove();

$('#totmrgab').remove();
$('.totmrgab').remove();

$('#totmrgot').remove();
$('.totmrgot').remove();


$('#totafn').remove();
$('.totafn').remove();

$('#totafnab').remove();
$('.totafnab').remove();

$('#totafnot').remove();
$('.totafnot').remove();


$('#totabamt').remove();
$('.totabamt').remove();

$('#tototamt').remove();
$('.tototamt').remove();

$('#perkg').remove();
$('.perkg').remove();

$('#subtot').remove();
$('.subtot').remove();

$('#holdsalamt').remove();
$('.holdsalamt').remove();

$('#epfamt').remove();
$('.epfamt').remove();

$('#empinsamt').remove();
$('.empinsamt').remove();

$('#totadcount').remove();
$('.totadcount').remove();

$('#totadamt').remove();
$('.totadamt').remove();

$('#amttored').remove();
$('.amttored').remove();

$('#paysal').remove();
$('.paysal').remove();

$('#lascarfor').remove();
$('.lascarfor').remove();

$('#topaysal').remove();
$('.topaysal').remove();

$('#finsal').remove();
$('.finsal').remove();


$('#ttetotadamt').remove();
$('.ttetotadamt').remove();

$('#empadhistory').find('tr').remove();
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#sakgemplist').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#sakgemplist').removeClass('green-border');
		
	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	  $('#empdoj').append('No Records')
       	  $('#empdep').append('No Records')
       	   }
          else
       	   	{
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
              $('#valueget').after('<div class="form-group p-0 empdoj"><label for="empdoj">Date of Join</label><input type="text" class="form-control" id="empdoj" name="empdoj" disabled="disabled" title="Date of join" value="'+element.qeukgempdoj+'"></div>')
              $('#empdoj').after('<div class="form-group p-0 empdep"><label for="empdep">Department</label><input type="text" class="form-control" id="empdep" name="empdep" disabled="disabled" title="Employee Department" value="'+element.qeukgempdep+'"></div>')
              $('#limitcorss').after('<div class="form-group p-0 amttoadd"><label for="amttoadd">Salary(Limit Cross Employee - Amount to add)</label><input type="text" class="form-control" id="amttoadd" name="amttoadd" title="How much amount you need to pay for Limit cross employee" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="addlimitcrossempsal(this.value)" autocomlete="off" value=""></div>')
                    });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	
	// this is for total advance
	// will set controller for salary fixing
	$.ajax({
		
	     type: "GET",
              url: "GetTTEmpSalaryFixDetails?empidforsal="+empidvalue+"&datevalueforsal="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#totad').append('No records');
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
             // style="color:#0000FF;font-size:30px;font-weight:bold;
              $('#sastandemplist').after('<div class="row" id="firstrow"><div class="col-sm-6"><div class="form-group p-0 fixsal"><label for="fixsal">FIXED SALARY</label><input type="text" class="form-control" id="fixsal" name="fixsal" disabled="disabled" title="FIXED SALARY" value="'+element.ttetotfixsal+'"></div></div><div class="col-sm-6">  <div class="form-group p-0 perdaysal"><label for="perdaysal">Per Day Salary</label><input type="text" class="form-control" id="perdaysal" name="perdaysal" disabled="disabled" title="Employee Per Day Salary" value="'+element.tteperdaysal+'"></div></div></div>')
              $('#firstrow').after('<div class="row" id="secondrow"><div class="col-sm-4"><div class="form-group p-0 totmrg"><label for="totmrg">Total Morning</label><input type="text" class="form-control" id="totmrg" name="totmrg" disabled="disabled" title="Sum of Total morning Entry" value="'+element.ttetotmrg+'"></div> </div>  <div class="col-sm-4"><div class="form-group p-0 totmrgab"><label for="totafn">Total Morning AB.</label><input type="text" class="form-control" id="totmrgab" name="totmrgab" disabled="disabled" title="Sum of Total Morning Absentes"  value="'+element.ttetotmrgab+'"></div></div><div class="col-sm-4"><div class="form-group p-0 totmrgot"><label for="totmrgot">Morning OT</label><input type="text" class="form-control" id="totmrgot" name="totmrgot" disabled="disabled" title="Sum of Total Morning OT"  value="'+element.ttetotmrgot+'"></div></div></div>')
              $('#secondrow').after('<div class="row" id="thirdrow"><div class="col-sm-4"><div class="form-group p-0 totafn"><label for="totafn">Total Afternoon</label><input type="text" class="form-control" id="totafn" name="totafn" disabled="disabled" title="Sum of Total Afternoon Entry" value="'+element.ttetotafn+'"></div> </div> <div class="col-sm-4">   <div class="form-group p-0 totafnab"><label for="totafnab">Total Afternoon AB.</label><input type="text" class="form-control" id="totafnab" name="totafnab" disabled="disabled" title="Sum of Total Afternoon Absentes" value="'+element.ttetotafnab+'"></div></div><div class="col-sm-4"><div class="form-group p-0 totafnot"><label for="totafnot">Afternoon OT</label><input type="text" class="form-control" id="totafnot" name="totafnot" disabled="disabled" title="Sum of Total Afternoon OT"  value="'+element.ttetotafnot+'"></div></div> </div>')
              $('#thirdrow').after('<div class="row" id="fourthrow"><div class="col-sm-6"><div class="form-group p-0 totabamt"><label for="totabamt">Absent Amount</label><input type="text" class="form-control" id="totabamt" name="totabamt" readonly title="Absent Days Amount" value="'+element.tteabamount+'"></div>  </div>  <div class="col-sm-6"> <div class="form-group p-0 tototamt"><label for="tototamt">OT Amount</label><input type="text" class="form-control" id="tototamt" name="tototamt" disabled="disabled" title="OT days Amount" value="'+element.tteotamount+'"></div></div></div>')
              $('#fourthrow').after('<div class="row" id="5throw"><div class="col-sm-6"><div class="form-group p-0 totadcount"><label for="totadcount">Total Advance</label><input type="text" class="form-control" id="totadcount" name="totadcount" disabled="disabled" title="Total Advance" value=" '+element.ttetotadcount+'"></div>  </div>  <div class="col-sm-6"> <div class="form-group p-0 ttetotadamt"><label for="ttetotadamt">Total Advance Amount</label><input type="text" class="form-control" id="ttetotadamt" name="ttetotadamt" disabled="disabled" title="Employee Total Advance Amount" value="'+element.ttetotadamt+'"></div></div></div>')
              $('#5throw').after('<div class="row" id="6throw"><div class="col-sm-6"><div class="form-group p-0 epfamt"><label for="epfamt">Employee EPF Amount</label><input type="text" class="form-control" id="epfamt" name="epfamt" disabled="disabled" title="Employee PF Amount" value=" '+element.ttepfamt+'"></div>  </div>  <div class="col-sm-6"> <div class="form-group p-0 empinsamt"><label for="empinsamt">Employee Insurance Amount</label><input type="text" class="form-control" id="empinsamt" name="empinsamt" disabled="disabled" title="Employee Insurance Amount" value="'+element.tteinsamt+'"></div></div></div>')
              $('#6throw').after('<div class="row" id="7throw"><div class="col-sm-6"><div class="form-group p-0 lascarfor"><label for="lascarfor">Last Month Carry Forward Amt.</label><input type="text" class="form-control" id="lascarfor" name="lascarfor" disabled="disabled" title="Previous month carry forward amount" value="'+element.tteamttocarry+'"></div></div><div class="col-sm-6"> <div class="form-group p-0 amttored"><label for="amttored">Amount to Reduced</label><input type="text" class="form-control" id="amttored" name="amttored" disabled="disabled" title="Amount need to reduced= total advance amount+pfamount" value="'+element.tteamttored+'"></div></div>')
              /*
				 * $('#7throw').after('<div class="row" id="8throw"><div
				 * class="col-sm-6"><div class="form-group p-0 subtot"><label
				 * for="subtot">Sub Total Amount (Rs.)</label><input
				 * type="text" class="form-control" id="subtot" name="subtot"
				 * disabled="disabled" title="Sub Total Amount (Final kg * Per
				 * KG Amount)" value="'+element.esfsubtot1+'"></div> </div>
				 * </div>')
				 */
              $('#7throw').after('<div class="form-group p-0 holdsalamt"><label for="holdsalamt">Previous Month Hold Salary Amount</label><input type="text" class="form-control" id="holdsalamt" name="holdsalamt" disabled="disabled" title="Employee Previous month hold Salary" style="color:#0000FF;font-size:30px;font-weight:bold; " value="'+element.tteholdsalamt+'"></div>')
              $('#holdsalamt').after('<div class="form-group p-0 finsal"><label for="finsal">Final Amount</label><input type="text" class="form-control" id="finsal" name="finsal" disabled="disabled" title="Employee Final Salary" value="'+element.ttefinalsal+'"></div>')
              
              // $('#8throw').after('<div class="form-group p-0 finsal"><label
				// for="finsal">Final Amount</label><input type="text"
				// class="form-control" id="finsal" name="finsal"
				// disabled="disabled" title="Employee Final Salary"
				// value="'+element.esffinalsal+'"></div>')
              
              $('#finsal').after('<div class="form-group p-0 paysal"><label for="paysal">Salary</label><input type="text" style="color:green;font-size:20px;" class="form-control" id="paysal" name="finsal" disabled="disabled" title="Employee Final Salary" value="'+element.ttefinalpaysal+'"></div>')
              $('#paysal').after('<div class="form-group p-0 carryfor"><label for="carryfor">Carry Forward(to Next Month)</label><input type="text" class="form-control" id="carryfor" name="carryfor" title="How much amount you need carry forward to next month" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="getgrandtotalsalary(this.value)" autocomlete="off" value=""></div>')
             
              
              
              /* font-weight:bold; */
              count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#totad').append('<b>error</b>')
              	               }
          });
	}
	
		
}


function ttempfixedsal()
{
	let paysal=$('#paysal').val();
	
	let paysalc=parseInt(paysal);
	if(paysalc<0)
	{
		$('#paysal').addClass('green-border');
	alert("Watch carefully...! this is Minus salary(Salary Limit Cross) Calculation");
	return false;
	}
	else
		{
		$('#paysal').removeClass('green-border');
		let datevalue=$('#udatevalue').val();
		let empid=$('#sastandemplist').val();
		let fixsal=$('#fixsal').val();
		let perdaysal=$('#perdaysal').val();
		let totmrg=$('#totmrg').val();
		let totmrgab=$('#totmrgab').val();
		let totmrgot=$('#totmrgot').val();
		let totafn=$('#totafn').val();
		let totafnab=$('#totafnab').val();
		let totafnot=$('#totafnot').val();
		let totadcount=$('#totadcount').val();
		let ttetotadamt=$('#ttetotadamt').val();
		let epfamt=$('#epfamt').val();
		let empinsamt=$('#empinsamt').val();
		let lascarfor=$('#lascarfor').val();
		let amttored=$('#amttored').val();
		let absentamount=$('#totabamt').val();
		let otamount=$('#tototamt').val();
		let premthsalhol=$('#holdsalamt').val();
		let thismonthcarfor=$('#carryfor').val();
		let finalsalary=$('#finsal').val();
		let statusfix="active";
		let grandsal=$('#grdsal').val();
		
		
	 if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
		alert("Check date value values");
		$('#udatevalue').addClass('green-border');
		$("#udatevalue").fadeIn("slow");
		return false;
		}
	 else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
		alert("Check employee values");
		$('#sastandemplist').addClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 
	 else if(fixsal === 'null' || fixsal === '' || fixsal === null)
		{
		alert("Check fixed Salary Amount");
		$('#fixsal').addClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 else if(perdaysal === 'null' || perdaysal === '' || perdaysal === null)
		{
	alert("Check Per Day Salary Amount");
	$('#fixsal').removeClass('green-border');
	$('#perdaysal').addClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	
	else if(totmrg=== 'null' || totmrg === '' || totmrg === null)
		{
	alert("Check Total entried morning ");
	$('#totmrg').addClass('green-border');
	$('#fixsal').removeClass('green-border');
	$('#perdaysal').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(totmrgab=== 'null' || totmrgab === '' || totmrgab === null)
		{
	alert("Check total morning absent list");
	$('#totmrgab').addClass('green-border');
	$('#totmrg').removeClass('green-border');
	$('#fixsal').removeClass('green-border');
	$('#perdaysal').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
			
	else if(totmrgot=== 'null' || totmrgot === '' || totmrgot === null)
			{
		alert("Check total morning OT");
		$('#totmrgot').addClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#fixsal').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}
	else if(totafn=== 'null' || totafn === '' || totafn === null)
			{
		alert("Check total Entried Afternoon");
		$('#totafn').addClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#fixsal').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}
	else if(totafnab=== 'null' || totafnab === '' || totafnab === null)
			{
		alert("Check total Afternoon Absent");
		$('#totafnab').addClass('green-border');
		$('#totafn').removeClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#fixsal').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}

	else if(totafnot=== 'null' || totafnot === '' || totafnot === null)
			{
		alert("Check total Afternoon OT");
		$('#totafnot').addClass('green-border');
		$('#totafnab').removeClass('green-border');
		$('#totafn').removeClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#fixsal').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}
	else if(totadcount=== 'null' || totadcount === '' || totadcount === null)
			{
		alert("Check total advance Count");
		$('#totadcount').addClass('green-border');
		$('#totafnot').removeClass('green-border');
		$('#totafnab').removeClass('green-border');
		$('#totafn').removeClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#fixsal').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}
	else if(ttetotadamt=== 'null' || ttetotadamt === '' || ttetotadamt === null)
			{
		alert("Check total advance amount");
		$('#ttetotadamt').addClass('green-border');
		$('#totadcount').removeClass('green-border');
		$('#totafnot').removeClass('green-border');
		$('#totafnab').removeClass('green-border');
		$('#totafn').removeClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#fixsal').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}
	else if(epfamt=== 'null' || epfamt === '' || epfamt === null)
		{
		alert("Check pf amount values");
		$('#epfamt').addClass('green-border');
		$('#ttetotadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
		$('#totafnot').removeClass('green-border');
		$('#totafnab').removeClass('green-border');
		$('#totafn').removeClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#fixsal').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
	return false;
		}

		else if(empinsamt=== 'null' || empinsamt === '' || empinsamt === null)
			{
			alert("Check pf amount values");
			$('#epfamt').addClass('green-border');
			
			$('#ttetotadamt').removeClass('green-border');
			$('#totadcount').removeClass('green-border');
			$('#totafnot').removeClass('green-border');
			$('#totafnab').removeClass('green-border');
			$('#totafn').removeClass('green-border');
			$('#totmrgot').removeClass('green-border');
			$('#totmrgab').removeClass('green-border');
			$('#totmrg').removeClass('green-border');
			$('#fixsal').removeClass('green-border');
			$('#perdaysal').removeClass('green-border');
			$('#sastandemplist').removeClass('green-border');
			$('#udatevalue').removeClass('green-border');
		return false;
		}



	
		else if(lascarfor=== 'null' || lascarfor === '' || lascarfor === null)
			{
		alert("Check previous month carried amount values");
		$('#lascarfor').addClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				$('#fixsal').removeClass('green-border');
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
		return false;
			}
			else if(amttored=== 'null' || amttored === '' || amttored === null)
			{
		alert("Check amount to reduced values");
		$('#amttored').addClass('green-border');
		$('#lascarfor').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				$('#fixsal').removeClass('green-border');
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
		return false;
				}

			else if(premthsalhol=== 'null' || premthsalhol === '' || premthsalhol === null)
			{
		alert("Check this previous month hold salary amount values");
		$('#holdsalamt').addClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#lascarfor').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				$('#fixsal').removeClass('green-border');
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
		return false;
				}

	else if(thismonthcarfor=== 'null' || thismonthcarfor === '' || thismonthcarfor === null)
			{
		alert("Check this month carried for values");
		$('#carryfor').addClass('green-border');
		$('#holdsalamt').removeClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#lascarfor').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
				
				$('#empinsamt').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				$('#fixsal').removeClass('green-border');
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
		return false;
				}
				else if(finalsalary=== 'null' || finalsalary === '' || finalsalary === null)
				{
			alert("Check final salary values");
			$('#finsal').addClass('green-border');
			$('#carryfor').removeClass('green-border');
		$('#holdsalamt').removeClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#lascarfor').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
				
				$('#empinsamt').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				$('#fixsal').removeClass('green-border');
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
			return false;
					}
	else if(paysal=== 'null' || paysal === '' || paysal === null)
		{
	alert("Check pay salary values");
	$('#paysal').addClass('green-border');
	$('#finsal').removeClass('green-border');
			$('#carryfor').removeClass('green-border');
				$('#holdsalamt').removeClass('green-border');
				$('#amttored').removeClass('green-border');
				$('#lascarfor').removeClass('green-border');
				$('#totadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				
				$('#empinsamt').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				$('#fixsal').removeClass('green-border');
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(grandsal=== 'null' || grandsal === '' || grandsal === null)
		{
	alert("Check grand total values");
	$('#grdsal').addClass('green-border');
				$('#paysal').removeClass('green-border');
				$('#finsal').removeClass('green-border');
				$('#carryfor').removeClass('green-border');
				$('#holdsalamt').removeClass('green-border');
				$('#amttored').removeClass('green-border');
				$('#lascarfor').removeClass('green-border');
				$('#totadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				
				$('#empinsamt').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				$('#fixsal').removeClass('green-border');
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
	else
		{
			$('#grdsal').removeClass('green-border');
			$('#paysal').removeClass('green-border');
			$('#finsal').removeClass('green-border');
			$('#carryfor').removeClass('green-border');
			$('#holdsalamt').removeClass('green-border');
			$('#amttored').removeClass('green-border');
			$('#lascarfor').removeClass('green-border');
			$('#totadamt').removeClass('green-border');
			$('#totadcount').removeClass('green-border');
			
			$('#empinsamt').removeClass('green-border');
			$('#epfamt').removeClass('green-border');
			$('#ttetotadamt').removeClass('green-border');
			$('#totadcount').removeClass('green-border');
			$('#totafnot').removeClass('green-border');
			$('#totafnab').removeClass('green-border');
			$('#totafn').removeClass('green-border');
			$('#totmrgot').removeClass('green-border');
			$('#totmrgab').removeClass('green-border');
			$('#totmrg').removeClass('green-border');
			$('#fixsal').removeClass('green-border');
			$('#perdaysal').removeClass('green-border');
			$('#sastandemplist').removeClass('green-border');
			$('#udatevalue').removeClass('green-border');
		$.ajax({
			type:"POST",
		     url:"AddSalarytoTTEMP",
		     async: false,
		     data: "datevalue="+datevalue+"&empid="+empid+"&fixsal="+fixsal+
		     "&absentamount="+absentamount+"&otamount="+otamount+
			 "&perdaysal="+perdaysal+"&totmrg="+totmrg+"&totmrgab="+totmrgab
			 +"&totmrgot="+totmrgot+"&totafn="+totafn+"&totafnab="+totafnab
			 +"&totafnot="+totafnot+"&totadcount="+totadcount+"&ttetotadamt="+ttetotadamt
		     +"&epfamt="+epfamt+"&empinsamt="+empinsamt+"&lascarfor="+lascarfor
		     +"&amttored="+amttored+"&finalsalary="+paysal+"&premthsalhol="+premthsalhol+
		     "&precarfor="+lascarfor+"&thismonthcarfor="+thismonthcarfor+"&grandsal="+grandsal+"&statusfix="+statusfix,
		      success: function(data){
		      $('.content-wrapper').html(data);
		}
		});
		
		}
		}
	 
}

$(document).ready(function(){
	$('#reasonvalue').hide();
	$("#attendance").change(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    var value = $(this).val();
	    if(value=="absent" ){
            //jQuery("textarea").hide()
                $("#reasonvalue").show();
            }
	    else
	    	{
	    	$("#reasonvalue").hide();
	    	}
});
});

$(document).ready(function(){
	  $("#ttempholdsal").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "ttempsetholdforsal.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});


function setttempsalhold(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	
	$('#grdsal').remove();
	$('.grdsal').remove();
	
	$('#statusvalue').remove();
	$('.statusvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();

	$('.hiddensalid').remove();
	$('#hiddensalid').remove();
	
	$('#statusvalue, .statusvalue').find('label').remove();
	$('#grdsal, .grdsal').find('label').remove();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetTTEmpDateSalaryInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#grdsal').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#kgemplist').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary Value</label><input class="form-control p-0" type="text" disabled="disabled" id="grdsal" name="grdsal" style="color:red;font-size:30px;font-weight:bold;" value="'+element.hsempgrandtotalsal+'"/></div>')
              $('#grdsal').after('<div class="form-group p-0 statusvalue"><label for="statusvalue">Set Salary Status</label><select class="form-control" id="statusvalue" name="statusvalue"><option value="">Select value</option><option value="hold">Hold</option></select></div>')
              $('#statusvalue').after('<div class="form-group p-0 hiddensalid"><input class="form-control p-0" type="hidden" id="hiddensalid" name="hiddensalid" value="'+element.hsempsalid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.hsempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#grdsal').append('error')
              	               }
          });
	}
	
	}

function setttempholdsalary()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#kgemplist').val();
	let salid=$(':hidden#hiddensalid').val();
	let grandtotsal=$('#grdsal').val();
	let salstatus=$('#statusvalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
		}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#kgemplist').addClass('green-border');
		  alert("Select Proper Employee");
		}
		else if(salid === 'null' || salid === '' || salid === null || salid===0)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
		
		  alert("Refresh the page and try again");
		}
	
		else if(grandtotsal === 'null' || grandtotsal === '' || grandtotsal === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').addClass('green-border');
				alert("Refresh the page and try again");
		}
		else if(salstatus === 'null' || salstatus === '' || salstatus === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').removeClass('green-border');
				$('#statusvalue').addClass('green-border');
				alert("Select Proper Salary status");
	}
		else{
			
			  dataString1="datevalue="+datevalue+"&empid="+empid+"&salid="+salid+"&grandtotsal="+grandtotsal+"&salstatus="+salstatus;
			  $.ajax({
		       type:"POST",
		        url:"AddTTEmpSalHold",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#statusvalue").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

$(document).ready(function(){
	  $("#ttholdsalreleased").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "ttholdsalreleased.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getttempidholdsal()
{
	let datevalue=$('#udatevalue').val();
	let statis='hold';
$(document).ready(function() {
	$('#sakgemplist').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "TTEmpHoldSalList?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.hsalempid+'">'+element.hsalempcode+"-->"+element.hsalempname+'</option>';
		 	                  });
		 	                  $('#sakgemplist').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#sakgemplist').append('<option value="">No Values</option>');
		                        	               }
		                    });
		});
}

function getholdsalttempdetail(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	
	$('#grdsal').remove();
	$('.grdsal').remove();
	
	$('#statusvalue').remove();
	$('.statusvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();

	$('.hiddensalid').remove();
	$('#hiddensalid').remove();
	
	$('#statusvalue, .statusvalue').find('label').remove();
	$('#grdsal, .grdsal').find('label').remove();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetTTEmpDateSalaryInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#grdsal').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#sakgemplist').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary Value</label><input class="form-control p-0" type="text" disabled="disabled" id="grdsal" name="grdsal" style="color:red;font-size:30px;font-weight:bold;" value="'+element.hsempgrandtotalsal+'"/></div>')
              $('#grdsal').after('<div class="form-group p-0 statusvalue"><label for="statusvalue">Set Salary Status</label><select class="form-control" id="statusvalue" name="statusvalue"><option value="">Select value</option><option value="released">Released</option></select></div>')
              $('#statusvalue').after('<div class="form-group p-0 hiddensalid"><input class="form-control p-0" type="hidden" id="hiddensalid" name="hiddensalid" value="'+element.hsempsalid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.hsempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#grdsal').append('error')
              	               }
          });
	}
	
	}

function setttholdsaltorelease()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#sakgemplist').val();
	let salid=$(':hidden#hiddensalid').val();
	let grandtotsal=$('#grdsal').val();
	let salstatus=$('#statusvalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
		}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#sakgemplist').addClass('green-border');
		  alert("Select Proper Employee");
		}
		else if(salid === 'null' || salid === '' || salid === null || salid===0)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
		
		  alert("Refresh the page and try again");
		}
	
		else if(grandtotsal === 'null' || grandtotsal === '' || grandtotsal === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').addClass('green-border');
				alert("Refresh the page and try again");
		}
		else if(salstatus === 'null' || salstatus === '' || salstatus === null)
		{getonthatdayadvancedetails
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').removeClass('green-border');
				$('#statusvalue').addClass('green-border');
				alert("Select Proper Salary status");
	}
		else{
			
			  dataString1="datevalue="+datevalue+"&empid="+empid+"&salid="+salid+"&grandtotsal="+grandtotsal+"&salstatus="+salstatus;
			  $.ajax({
		       type:"POST",
		        url:"TTEmpSalHoldtoRelease",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#statusvalue").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

$(document).ready(function(){
	  $("#ttgetsalaryreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "ttempsalaryhistory.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}
});
});
});

function getttsalarydetails()
{
	let udatevalue=$('#udatevalue').val();
		
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"ttempsalaryhistory.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

$(document).ready(function(){
	  $("#pdattendance").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "pdaddattendance.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function pdgetselevalues()
{
	let udatevalue=$('#udatevalue').val();
	let sessionid=$('#atsess').val();
	let sessiontext=$('#atsess>option:selected').text();
	
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else if(sessionid === 'null' || sessionid === '' || sessionid === null)
  		{
  				
  		$('#atsess').addClass('green-border');
  		$('#udatevalue').removeClass('green-border');
  		  alert("Select Proper Attendance session");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  			$('#atsess').removeClass('green-border');
  			dataString="getdatevaluefromform="+udatevalue+"&sessionid="+sessionid+"&sessiontext="+sessiontext;
  					$.ajax({
  						        type:"POST",
  						        url:"pdaddattendance.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

function pdgetunlistempidsessionbased()
{
	// let datevalue=$('#udatevalue').val();
	let datevalue=$(':hidden#hiddendate').val();
	let sessionid=$(':hidden#hiddensessionid').val();
	let statis='active';
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
				
		$('#udatevalue').addClass('green-border');
		  alert("Select proper date and click set button");
				}
	else if(sessionid === 'null' || sessionid === '' || sessionid === null)
		{
		
		$('#atsess').addClass('green-border');
  		$('#udatevalue').removeClass('green-border');
  		  alert("Select Proper Attendance session");
		}
	
	else{
	$('#empbulkid').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "PDEmpIDSessionBased?datevalue="+datevalue+"&statusvalue="+statis+"&sessionid="+sessionid,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.quempid+'">'+element.quempcode+"-->"+element.quempname+'</option>';
		 	                  });
		 	                  $('#empbulkid').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#empbulkid').append('<option value="">No Values</option>');
		                        	               }
		                    });
	}
}

function addpdattendance()
{
	let datevalue=$(':hidden#hiddendate').val();
	let atsid=$('#hiddensessionid').val();
	let empid=$('#empbulkid').val();
	let attendance=$('#attendance').val();
	let sessiontext=$(':hidden#hiddensessiontext').val();
	let reason=$('#reason').val();
	//alert(reason);

	if(datevalue==='null' || datevalue===''||datevalue===null)
	  {                                         
	  alert("Select proper date");
	  $('#udatevalue').addClass('green-border');
	  return false;
	  }
	
	else if(empid==='null' || empid===''||empid===null || empid===0)
	  {
	  alert("Select proper employee");
	  $('#udatevalue').removeClass('green-border');
	  $('#empbulkid').addClass('green-border');
	  return false;
	  }
	
	else if(atsid==='null' || atsid===''||atsid===null || atsid===0)
	  {
	  alert("Select proper employee");
	  $('#udatevalue').removeClass('green-border');
	  $('#empbulkid').removeClass('green-border');
	  $('#atsess').addClass('green-border');
	  return false;
	  }
	
	else if(attendance==='null' || attendance===''||attendance===null)
		{
		 alert("Select proper attendance");
		  $('#empbulkid').removeClass('green-border');
		  $('#udatevalue').removeClass('green-border');
		  $('#atsess').removeClass('green-border');
		  $('#attendance').addClass('green-border');
		  return false;
		}
	else if(attendance==='absent' && reason==='' || attendance==='null' ||  attendance===null)
		{
		alert("Enter proper reason");
		  $('#empbulkid').removeClass('green-border');
		  $('#udatevalue').removeClass('green-border');
		  $('#atsess').removeClass('green-border');
		  $('#reason').addClass('green-border');
		}
	else
		{
		$('#empbulkid').removeClass('green-border');
		  $('#udatevalue').removeClass('green-border');
		  $('#atsess').removeClass('green-border');
		  $('#attendance').removeClass('green-border');
		  
		  var dataString="empid="+empid+"&atsid="+atsid+"&datevalue="+datevalue+"&attendance="+attendance+"&sessiontext="+sessiontext+"&reason="+reason;
		  $.ajax({
	     type:"POST",
	      url:"AddPDAttendance",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}

$(document).ready(function(){
	  $("#pdupdateattendance").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "updatepdattendance.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function gepdtempatteninfo(empid)
{
	let datevalue=$('#udatevalue').val();
	let atsid=$('#atsess').val();
	let empidvalue=empid;
	$('#getvalue').remove();
	$('#oldatten').remove();
	$('#curattenvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();
	$('.oldatten').remove();
	
	$('.curkgvalue').remove();
	$('.hiddenatid').remove();
	$('#hiddenatid').remove();
	$('#oldatten, .oldatten').find('label').remove();
	$('#curattenvalue, .curattenvalue').find('label').remove();
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetPDEmpAttenInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue,atsid:atsid},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#oldatten').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#standempid').after('<div class="form-group p-0 oldatten"><label for="oldatten">Old Attendace Value</label><input class="form-control p-0" type="text" disabled="disabled" id="oldatten" name="oldatten" value="'+element.pdoldatten+'"/></div>')
              $('#oldatten').after('<div class="form-group p-0 curattenvalue"><label for="curattenvalue">Current Attendance</label><select class="form-control" id="curattenvalue" name="curattenvalue"><option value="">Select Any One</option><option value="present">Present</option><option value="absent">Absent</option></select></div>')
              $('#curattenvalue').after('<div class="form-group p-0 hiddenatid"><input class="form-control p-0" type="hidden" id="hiddenatid" name="hiddenatid" value="'+element.pdatid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.pdemphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
            });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#oldatten').append('error')
              	               }
          });
	}
	
	}

function updatepdempattendance()
{
		let curattenvalue=$('#curattenvalue').val();
	let empid=$('#standempid').val();
	let ttatid=$(':hidden#hiddenatid').val();
	let datevalue=$('#udatevalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#standempid').addClass('green-border');
		  alert("Select Proper Employee");
	}
		else if(curattenvalue === 'null' || curattenvalue === '' || curattenvalue === null)
	{
			$('#udatevalue').removeClass('green-border');
			$('#standempid').removeClass('green-border');
			$('#curattenvalue').addClass('green-border');
	  alert("Select proper attendance");
}
	
		else if(ttatid === 'null' || ttatid === '' || ttatid === null || ttatid ===0)
		{
				$('#udatevalue').addClass('green-border');
				$('#standempid').addClass('green-border');
		$('#hiddenatid').addClass('green-border');
		  alert("Refresh the page and try again");
	}
		else{
			
			  dataString1="ttatid="+ttatid+"&curattenvalue="+curattenvalue;
			  $.ajax({
		       type:"POST",
		        url:"UpdatePDAttendance",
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

$(document).ready(function(){
	  $("#fixpdsalaryamount").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "pdempsalamtfixing.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addpdsalamount()
{
	let salamount=$('#salamount').val();
	// let fixingdate=$('#fixingdate').val();
	if(salamount === 'null' || salamount === '' || salamount === null)
	{
		$('#salamount').addClass('green-border');
		alert("Enter Salary Amount");
	}
	/*
	 * else if(fixingdate === 'null' || fixingdate === '' || fixingdate ===
	 * null) { $('#standamt').removeClass('green-border');
	 * $('#fixingdate').addClass('green-border'); alert("Enter Fixing Date"); }
	 */
		else{
			$('#standamt').removeClass('green-border');
			// $('#fixingdate').removeClass('green-border');
			dataString1="salamount="+salamount;
			  $.ajax({
		      type:"POST",
		      url:"AddPDSalAmount",
		      async: false,
		      data: dataString1,
		          success: function(data){
		        $('.content-wrapper').html(data);
		   }
		 });
		}
}

$(document).ready(function(){
	
	$(".editpdsalamt").click(function(){
		/* $("#updatekgamt-modal").modal("show") */
	var upstandpriid=$(this).attr('id'); 
		
	$.ajax({
	url:"pdempsalamtfixing.jsp?salamoutid="+upstandpriid,
	type:"post",
	data:"salamoutid="+upstandpriid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

function updatepdsalamount()
{
	let upstandpriid=$(':hidden#upstandpriid').val();
	let getsalamount=$('#getsalamount').val();
	// alert(getsalamount);
	if(getsalamount === 'null' || getsalamount === '' || getsalamount === null)
	{
		$('#getsalamount').addClass('green-border');
		alert("Enter Proper Amount");
	}
	else
	{
		$('#getsalamount').removeClass('green-border');
		dataString1="getsalamount="+getsalamount+"&upstandpriid="+upstandpriid;
		  $.ajax({
	      type:"POST",
	      url:"UpdatePDEmpSal",
	      async: false,
	      data: dataString1,
	          success: function(data){
	        	$('.content-wrapper').html(data);
	   }
	 });
	}
}

$(document).ready(function(){
	  $("#addpdemptosalary").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "addpdemptosalary.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addpdempsalamounttype()
{
  var standprid=$('#standamttype').val();
  
  var empid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	empid.push($(this).val());
	    });
	/*
	 * var kgvalue = []; $.each($("input[name='kgvalue']"), function(){
	 * kgvalue.push($(this).val()); }); let saltype=$('#saltype').val();
	 */
	    
  let length=empid.length;
  
  if(empid === 'null' || empid === '' || empid === null|| empid===0)
		{
		alert("Check these values and Select these fields");
		$('#studenttable').addClass('green-border');
		 
		$("#selcardbody").fadeIn("slow");
		return false;
		}
  
  else if(standprid === 'null' || standprid === '' || standprid === null)
	{
	alert("Choose proper amount values in Stand Price");
	$('#standamttype').addClass('green-border');
	$('#studenttable').removeClass('green-border');
	$("#selcardbody").fadeIn("slow");
	return false;
	}
  else if(length === 'null' || length === '' || length===null || length == 0)
  {
  	$('#selcardbody').removeClass('green-border');
  alert("select proper employees into checkbox");
	$('#studenttable').addClass('green-border');
  return false;
  }
  
/*
 * else if(saltype==='null' || saltype===''||saltype===null) { alert("Select
 * proper Salary Type"); $('#studenttable').removeClass('green-border');
 * $('#saltype').addClass('green-border'); $("#saltype").fadeIn("slow"); }
 */

  else{
  	$('#studenttable').removeClass('green-border');
  	$('#standamttype').removeClass('green-border');
 
	   var dataString="empid="+empid+"&standprid="+standprid;
	  $.ajax({
     type:"POST",
      url:"AddPDEmpSalAmountType",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
  }
}

$(document).ready(function(){
	  $("#pdempsalamtdetails").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "pdempsalaryamountdetails.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

$(document).ready(function(){
	$(".pdupsalamtdetails").click(function(){
	var getempprid=$(this).attr('id'); 
	
	let status="active";
	$.ajax({
	url:"pdempsalaryamountdetails.jsp?getempprid="+getempprid,
	type:"post",
	data:"getempprid="+getempprid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

function updatepdempsalamt()
{
	let ugetempprid=$(':hidden#ugetempprid').val();
	let standamttype=$('#standamttype').val();
	let ustatus=$('#uselectstatus').val();
	
	if(ustatus === 'null' || ustatus === '' || ustatus === null)
	{
	$('#uselectstatus').addClass('green-border');
	  alert("Select proper status");
	
	}
	else if(standamttype === 'null' || standamttype === '' || standamttype === null)
	{
		$('#uselectstatus').removeClass('green-border');
		$('#ugetempprid').removeClass('green-border');
		$('#standamttype').addClass('green-border');
		
	  alert("Choose Proper Salary amount");
}
	else if(ugetempprid === 'null' || ugetempprid === '' || ugetempprid === null)
		{
			$('#uselectstatus').removeClass('green-border');
			$('#ugetempprid').removeClass('green-border');
			$('#standamttype').removeClass('green-border');
		  alert("Refresh the whole page and try again");
	}
	else{
			$('#uselectstatus').removeClass('green-border');
			$('#hemppfid').removeClass('green-border');
			  dataString1="ugetempprid="+ugetempprid+"&standpriid="+standamttype+"&ustatus="+ustatus;
			  $.ajax({
		       type:"POST",
		        url:"UpdatePDEmpSalAmountType",
		        async: false,
		        data: dataString1,
		            success: function(data){
		        	isFormValid1=data;
		        	/* $("#updateyearbtn").attr("disabled", true); */
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

$(document).ready(function(){
	  $("#pdempsalfix").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "pdempsalfix.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getpdempidnotsal()
{
	let datevalue=$('#udatevalue').val();
	let statis='active';
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
		alert("Select the proper date");
		$('#udatevalue').addClass('green-border');
		}
	else
		{
		$('#udatevalue').removeClass('green-border');
$(document).ready(function() {
	$('#sastandemplist').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "PDEmpSalList?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.pdsalempid+'">'+element.pdsalempcode+"-->"+element.pdsalempname+'</option>';
		 	                  });
		 	                  $('#sastandemplist').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#sastandemplist').append('<option value="">No Values</option>');
		                        	               }
		                    });
		});
		}
}

function pdsalarycalculated(empid)
{
	let datevalue=$('#udatevalue').val();
let empidvalue=empid;
$('#amttoadd').remove();
$('.amttoadd').remove();

$('#empohoto').remove();
$('.empohoto').remove();
$('#empdoj').remove();
$('.empdoj').remove();

$('#empdep').remove();
$('.empdep').remove();

////$('#fixsal').remove();
$('.fixsal').remove();

$('#perdaysal').remove();
$('.perdaysal').remove();

$('#totmrg').remove();
$('.totmrg').remove();

$('#totmrgab').remove();
$('.totmrgab').remove();

$('#totmrgpresent').remove();
$('.totmrgpresent').remove();


$('#totafn').remove();
$('.totafn').remove();

$('#totafnab').remove();
$('.totafnab').remove();

$('#totafnpresent').remove();
$('.totafnpresent').remove();


$('#totabamt').remove();
$('.totabamt').remove();

$('#tototamt').remove();
$('.tototamt').remove();

$('#perkg').remove();
$('.perkg').remove();

$('#subtot').remove();
$('.subtot').remove();

$('#holdsalamt').remove();
$('.holdsalamt').remove();

$('#totpresentamt').remove();
$('.totpresentamt').remove();

$('#totpresent').remove();
$('.totpresent').remove();

$('#lunlamt').remove();
$('.lunlamt').remove();

$('#totadcount').remove();
$('.totadcount').remove();

$('#totadamt').remove();
$('.totadamt').remove();

$('#amttored').remove();
$('.amttored').remove();

$('#paysal').remove();
$('.paysal').remove();

$('#lascarfor').remove();
$('.lascarfor').remove();

$('#topaysal').remove();
$('.topaysal').remove();

$('#finsal').remove();
$('.finsal').remove();


$('#ttetotadamt').remove();
$('.ttetotadamt').remove();

$('#empadhistory').find('tr').remove();
if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#sakgemplist').addClass('green-border');
	  alert("Select proper employee");
}
	
	else{
		$('#sakgemplist').removeClass('green-border');
		
	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	  $('#empdoj').append('No Records')
       	  $('#empdep').append('No Records')
       	   }
          else
       	   	{
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
              $('#valueget').after('<div class="form-group p-0 empdoj"><label for="empdoj">Date of Join</label><input type="text" class="form-control" id="empdoj" name="empdoj" disabled="disabled" title="Date of join" value="'+element.qeukgempdoj+'"></div>')
              $('#empdoj').after('<div class="form-group p-0 empdep"><label for="empdep">Department</label><input type="text" class="form-control" id="empdep" name="empdep" disabled="disabled" title="Employee Department" value="'+element.qeukgempdep+'"></div>')
              $('#limitcorss').after('<div class="form-group p-0 amttoadd"><label for="amttoadd">Salary(Limit Cross Employee - Amount to add)</label><input type="text" class="form-control" id="amttoadd" name="amttoadd" title="How much amount you need to pay for Limit cross employee" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="addlimitcrossempsal(this.value)" autocomlete="off" value=""></div>')
                    });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	
	// this is for total advance
	// will set controller for salary fixing
	$.ajax({
		
	     type: "GET",
              url: "GetPDEmpSalaryFixDetails?empidforsal="+empidvalue+"&datevalueforsal="+datevalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#totad').append('No records');
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
             // style="color:#0000FF;font-size:30px;font-weight:bold;
              $('#sastandemplist').after('<div class="form-group p-0 perdaysal" id="firstrow"><label for="perdaysal">Per Day Salary</label><input type="text" class="form-control" id="perdaysal" name="perdaysal" disabled="disabled" title="Employee Per Day Salary" value="'+element.pdeperdaysal+'"></div></div>')
              $('#firstrow').after('<div class="row" id="secondrow"><div class="col-sm-4"><div class="form-group p-0 totmrg"><label for="totmrg">Total Morning</label><input type="text" class="form-control" id="totmrg" name="totmrg" disabled="disabled" title="Sum of Total morning Entry" value="'+element.pdetotmrg+'"></div> </div>  <div class="col-sm-4"><div class="form-group p-0 totmrgpresent"><label for="totmrgpresent">Tot. MRG. Pre.</label><input type="text" class="form-control" id="totmrgpresent" name="totmrgpresent" disabled="disabled" title=""  value="'+element.pdetotmrgpresent+'"></div></div><div class="col-sm-4"><div class="form-group p-0 totmrgab"><label for="totafn">Total Morning AB.</label><input type="text" class="form-control" id="totmrgab" name="totmrgab" disabled="disabled" title="Sum of Total Morning Absentes"  value="'+element.pdetotmrgab+'"></div></div></div>')
              $('#secondrow').after('<div class="row" id="thirdrow"><div class="col-sm-4"><div class="form-group p-0 totafn"><label for="totafn">Total Afternoon</label><input type="text" class="form-control" id="totafn" name="totafn" disabled="disabled" title="Sum of Total Afternoon Entry" value="'+element.pdetotafn+'"></div> </div> <div class="col-sm-4"><div class="form-group p-0 totafnpresent"><label for="totafnpresent">Afternoon Present</label><input type="text" class="form-control" id="totafnpresent" name="totafnpresent" disabled="disabled" title="Sum of Total Afternoon OT"  value="'+element.pdetotafnpresent+'"></div></div><div class="col-sm-4">   <div class="form-group p-0 totafnab"><label for="totafnab">Total Afternoon AB.</label><input type="text" class="form-control" id="totafnab" name="totafnab" disabled="disabled" title="Sum of Total Afternoon Absentes" value="'+element.pdetotafnab+'"></div></div> </div>')
              $('#thirdrow').after('<div class="row" id="fourthrow"><div class="col-sm-6"><div class="form-group p-0 totpresent"><label for="totpresent">Total Present</label><input type="text" class="form-control" id="totpresent" name="totpresent" readonly title="Present Days" value="'+element.pdtotpresent+'"></div>  </div>  <div class="col-sm-6"> <div class="form-group p-0 totpresentamt"><label for="totpresentamt">Total Present Amount</label><input type="text" class="form-control" id="totpresentamt" name="totpresentamt" disabled="disabled" title="Total Present Amount" value="'+element.pdepresentamount+'"></div></div></div>')
              $('#fourthrow').after('<div class="row" id="5throw"><div class="col-sm-6"><div class="form-group p-0 totadcount"><label for="totadcount">Total Advance</label><input type="text" class="form-control" id="totadcount" name="totadcount" disabled="disabled" title="Total Advance" value=" '+element.pdetotadcount+'"></div>  </div>  <div class="col-sm-6"> <div class="form-group p-0 ttetotadamt"><label for="ttetotadamt">Total Advance Amount</label><input type="text" class="form-control" id="ttetotadamt" name="ttetotadamt" disabled="disabled" title="Employee Total Advance Amount" value="'+element.pdetotadamt+'"></div></div></div>')
              //$('#5throw').after('<div class="row" id="6throw"><div class="col-sm-6"><div class="form-group p-0 epfamt"><label for="epfamt">Employee EPF Amount</label><input type="text" class="form-control" id="epfamt" name="epfamt" disabled="disabled" title="Employee PF Amount" value=" '+element.ttepfamt+'"></div>  </div>  <div class="col-sm-6"> <div class="form-group p-0 empinsamt"><label for="empinsamt">Employee Insurance Amount</label><input type="text" class="form-control" id="empinsamt" name="empinsamt" disabled="disabled" title="Employee Insurance Amount" value="'+element.tteinsamt+'"></div></div></div>')
              $('#5throw').after('<div class="row" id="7throw"><div class="col-sm-6"><div class="form-group p-0 lascarfor"><label for="lascarfor">Last Month Carry Forward Amt.</label><input type="text" class="form-control" id="lascarfor" name="lascarfor" disabled="disabled" title="Previous month carry forward amount" value="'+element.pdeamttocarry+'"></div></div><div class="col-sm-6"> <div class="form-group p-0 amttored"><label for="amttored">Amount to Reduced</label><input type="text" class="form-control" id="amttored" name="amttored" disabled="disabled" title="Amount need to reduced= total advance amount+pfamount" value="'+element.pdeamttored+'"></div></div>')
              /*
				 * $('#7throw').after('<div class="row" id="8throw"><div
				 * class="col-sm-6"><div class="form-group p-0 subtot"><label
				 * for="subtot">Sub Total Amount (Rs.)</label><input
				 * type="text" class="form-control" id="subtot" name="subtot"
				 * disabled="disabled" title="Sub Total Amount (Final kg * Per
				 * KG Amount)" value="'+element.esfsubtot1+'"></div> </div>
				 * </div>')
				 */
              $('#7throw').after('<div class="row" id="8throw"><div class="col-sm-6"><div class="form-group p-0 lunlamt"><label for="lunlamt">Loading / Unloading Amount</label><input type="text" class="form-control" id="lunlamt" name="lunlamt" disabled="disabled" title="Employee Loading / Unloading amount" style="color:#0000FF;font-size:30px;font-weight:bold; " value="'+element.pdloadunloadamt+'"></div></div><div class="col-sm-6"><div class="form-group p-0 holdsalamt"><label for="holdsalamt">Previous Month Hold Salary Amount</label><input type="text" class="form-control" id="holdsalamt" name="holdsalamt" disabled="disabled" title="Employee Previous month hold Salary" style="color:#0000FF;font-size:30px;font-weight:bold; " value="'+element.pdeholdsalamt+'"></div></div></div>')
              $('#8throw').after('<div class="form-group p-0 finsal"><label for="finsal">Final Amount</label><input type="text" class="form-control" id="finsal" name="finsal" disabled="disabled" title="Employee Final Salary" value="'+element.pdefinalsal+'"></div>')
              
              // $('#8throw').after('<div class="form-group p-0 finsal"><label
				// for="finsal">Final Amount</label><input type="text"
				// class="form-control" id="finsal" name="finsal"
				// disabled="disabled" title="Employee Final Salary"
				// value="'+element.esffinalsal+'"></div>')
              
              $('#finsal').after('<div class="form-group p-0 paysal"><label for="paysal">Salary</label><input type="text" style="color:green;font-size:20px;" class="form-control" id="paysal" name="finsal" disabled="disabled" title="Employee Final Salary" value="'+element.pdefinalpaysal+'"></div>')
              $('#paysal').after('<div class="form-group p-0 carryfor"><label for="carryfor">Carry Forward(to Next Month)</label><input type="text" class="form-control" id="carryfor" name="carryfor" title="How much amount you need carry forward to next month" onkeypress="return event.charCode >= 48 && event.charCode <= 57" onkeyup="getgrandtotalsalary(this.value)" autocomlete="off" value=""></div>')
             
              
              
              /* font-weight:bold; */
              count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#totad').append('<b>error</b>')
              	               }
          });
	}
	
		
}

function pdempfixedsal()
{
	let paysal=$('#paysal').val();
	
	let paysalc=parseInt(paysal);
	if(paysalc<0)
	{
		$('#paysal').addClass('green-border');
	alert("Watch carefully...! this is Minus salary(Salary Limit Cross) Calculation");
	return false;
	}
	else
		{
		$('#paysal').removeClass('green-border');
		let datevalue=$('#udatevalue').val();
		let empid=$('#sastandemplist').val();
		//let fixsal=$('#fixsal').val();
		let perdaysal=$('#perdaysal').val();
		let totmrg=$('#totmrg').val();
		let totmrgpresent=$('#totmrgpresent').val();
		let totmrgab=$('#totmrgab').val();
		let totafn=$('#totafn').val();
		let totafnpresent=$('#totafnpresent').val();
		let totafnab=$('#totafnab').val();
		let totpresent=$('#totpresent').val();
		let totpresentamt=$('#totpresentamt').val();
		let totadcount=$('#totadcount').val();
		let ttetotadamt=$('#ttetotadamt').val();
		let lascarfor=$('#lascarfor').val();
		let amttored=$('#amttored').val();
		let premthsalhol=$('#holdsalamt').val();
		let thismonthcarfor=$('#carryfor').val();
		let loadunloadamt=$('#lunlamt').val();
		let finalsalary=$('#finsal').val();
		let statusfix="active";
		let grandsal=$('#grdsal').val();
		
		
	 if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
		alert("Check date value values");
		$('#udatevalue').addClass('green-border');
		$("#udatevalue").fadeIn("slow");
		return false;
		}
	 else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
		alert("Check employee values");
		$('#sastandemplist').addClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
		}
	 
	 else if(perdaysal === 'null' || perdaysal === '' || perdaysal === null)
		{
	alert("Check Per Day Salary Amount");
	
	$('#perdaysal').addClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	
	else if(totmrg=== 'null' || totmrg === '' || totmrg === null)
		{
	alert("Check Total entried morning ");
	$('#totmrg').addClass('green-border');
	
	$('#perdaysal').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}

	 
	 else if(totmrgpresent=== 'null' || totmrgpresent === '' || totmrgpresent === null)
		{
	alert("Check Total morning present ");
	$('#totmrgpresent').addClass('green-border');
	
	$('#perdaysal').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
	else if(totmrgab=== 'null' || totmrgab === '' || totmrgab === null)
		{
	alert("Check total morning absent list");
	$('#totmrgab').addClass('green-border');
	$('#totmrg').removeClass('green-border');
	$('#totmrgpresent').removeClass('green-border');
	$('#perdaysal').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
			}
			
	else if(totafn=== 'null' || totafn === '' || totafn === null)
			{
		alert("Check total Entried Afternoon");
		$('#totafn').addClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#totmrgpresent').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}
	 
	 
	 else if(totafnpresent=== 'null' || totafnpresent === '' || totafnpresent === null)
		{
	alert("Check total Afternoon Present");
	$('#totafnpresent').addClass('green-border');
	$('#totmrgot').removeClass('green-border');
	$('#totmrgab').removeClass('green-border');
	$('#totmrg').removeClass('green-border');
	$('#totmrgpresent').removeClass('green-border');
	$('#perdaysal').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
		}
	 
	else if(totafnab=== 'null' || totafnab === '' || totafnab === null)
			{
		alert("Check total Afternoon Absent");
		$('#totafnab').addClass('green-border');
		$('#totafn').removeClass('green-border');
		$('#totafnpresent').removeClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#totmrgpresent').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}
	 
	 else if(totpresent=== 'null' || totpresent === '' || totpresent === null)
		{
	alert("Check total present");
	$('#totpresent').addClass('green-border');
	$('#totafn').removeClass('green-border');
	$('#totafnpresent').removeClass('green-border');
	$('#totmrgot').removeClass('green-border');
	$('#totmrgab').removeClass('green-border');
	$('#totmrg').removeClass('green-border');
	$('#totmrgpresent').removeClass('green-border');
	$('#perdaysal').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
		}
	 
	 else if(totpresentamt=== 'null' || totpresentamt === '' || totpresentamt === null)
		{
	alert("Check total present Amount");
	$('#totpresentamt').addClass('green-border');
	$('#totafn').removeClass('green-border');
	$('#totafnpresent').removeClass('green-border');
	$('#totmrgot').removeClass('green-border');
	$('#totmrgab').removeClass('green-border');
	$('#totmrg').removeClass('green-border');
	$('#totmrgpresent').removeClass('green-border');
	$('#perdaysal').removeClass('green-border');
	$('#sastandemplist').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	return false;
		}
	 
	else if(totadcount=== 'null' || totadcount === '' || totadcount === null)
			{
		alert("Check total advance Count");
		$('#totpresentamt').removeClass('green-border');
		$('#totpresent').removeClass('green-border');
		$('#totadcount').addClass('green-border');
		$('#totafnot').removeClass('green-border');
		$('#totafnab').removeClass('green-border');
		$('#totafn').removeClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#totmrgpresent').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}
	else if(ttetotadamt=== 'null' || ttetotadamt === '' || ttetotadamt === null)
			{
		alert("Check total advance amount");
		$('#totpresent').removeClass('green-border');
		$('#ttetotadamt').addClass('green-border');
		$('#totadcount').removeClass('green-border');
		$('#totafnot').removeClass('green-border');
		$('#totafnab').removeClass('green-border');
		$('#totafn').removeClass('green-border');
		$('#totmrgot').removeClass('green-border');
		$('#totmrgab').removeClass('green-border');
		$('#totmrg').removeClass('green-border');
		$('#totmrgpresent').removeClass('green-border');
		$('#perdaysal').removeClass('green-border');
		$('#sastandemplist').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		return false;
			}
		
		else if(lascarfor=== 'null' || lascarfor === '' || lascarfor === null)
			{
		alert("Check previous month carried amount values");
		$('#lascarfor').addClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				$('#totpresent').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
		return false;
			}
			else if(amttored=== 'null' || amttored === '' || amttored === null)
			{
		alert("Check amount to reduced values");
		$('#amttored').addClass('green-border');
		$('#lascarfor').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				$('#totpresent').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
		return false;
				}

	 
	 else if(loadunloadamt=== 'null' || loadunloadamt === '' || loadunloadamt === null)
		{
	alert("Check this loading / unloading amount");
	$('#lunlamt').addClass('green-border');
	$('#amttored').removeClass('green-border');
	$('#lascarfor').removeClass('green-border');
	$('#totadamt').removeClass('green-border');
	$('#totadcount').removeClass('green-border');
			$('#epfamt').removeClass('green-border');
			$('#empinsamt').removeClass('green-border');
			
			$('#ttetotadamt').removeClass('green-border');
			$('#totadcount').removeClass('green-border');
			$('#totafnot').removeClass('green-border');
			$('#totafnab').removeClass('green-border');
			$('#totafn').removeClass('green-border');
			$('#totmrgot').removeClass('green-border');
			$('#totmrgab').removeClass('green-border');
			$('#totmrg').removeClass('green-border');
			
			$('#perdaysal').removeClass('green-border');
			$('#sastandemplist').removeClass('green-border');
			$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
			else if(premthsalhol=== 'null' || premthsalhol === '' || premthsalhol === null)
			{
		alert("Check this previous month hold salary amount values");
		$('#holdsalamt').addClass('green-border');
		$('#lunlamt').removeClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#lascarfor').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
		return false;
				}

	else if(thismonthcarfor=== 'null' || thismonthcarfor === '' || thismonthcarfor === null)
			{
		alert("Check this month carried for values");
		$('#carryfor').addClass('green-border');
		$('#holdsalamt').removeClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#lascarfor').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
		$('#lunlamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
		return false;
				}
				else if(finalsalary=== 'null' || finalsalary === '' || finalsalary === null)
				{
			alert("Check final salary values");
			$('#finsal').addClass('green-border');
			$('#carryfor').removeClass('green-border');
		$('#holdsalamt').removeClass('green-border');
		$('#amttored').removeClass('green-border');
		$('#lascarfor').removeClass('green-border');
		$('#totadamt').removeClass('green-border');
		$('#totadcount').removeClass('green-border');
		$('#lunlamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
			return false;
					}
	else if(paysal=== 'null' || paysal === '' || paysal === null)
		{
	alert("Check pay salary values");
	$('#paysal').addClass('green-border');
	$('#finsal').removeClass('green-border');
			$('#carryfor').removeClass('green-border');
				$('#holdsalamt').removeClass('green-border');
				$('#amttored').removeClass('green-border');
				$('#lascarfor').removeClass('green-border');
				$('#totadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#lunlamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
	return false;
			}

	else if(grandsal=== 'null' || grandsal === '' || grandsal === null)
		{
	alert("Check grand total values");
	$('#grdsal').addClass('green-border');
				$('#paysal').removeClass('green-border');
				$('#finsal').removeClass('green-border');
				$('#carryfor').removeClass('green-border');
				$('#holdsalamt').removeClass('green-border');
				$('#amttored').removeClass('green-border');
				$('#lascarfor').removeClass('green-border');
				$('#totadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#lunlamt').removeClass('green-border');
				$('#empinsamt').removeClass('green-border');
				$('#epfamt').removeClass('green-border');
				$('#ttetotadamt').removeClass('green-border');
				$('#totadcount').removeClass('green-border');
				$('#totafnot').removeClass('green-border');
				$('#totafnab').removeClass('green-border');
				$('#totafn').removeClass('green-border');
				$('#totmrgot').removeClass('green-border');
				$('#totmrgab').removeClass('green-border');
				$('#totmrg').removeClass('green-border');
				
				$('#perdaysal').removeClass('green-border');
				$('#sastandemplist').removeClass('green-border');
				$('#udatevalue').removeClass('green-border');
	return false;
			}
	 
	else
		{
			$('#grdsal').removeClass('green-border');
			$('#paysal').removeClass('green-border');
			$('#finsal').removeClass('green-border');
			$('#carryfor').removeClass('green-border');
			$('#holdsalamt').removeClass('green-border');
			$('#amttored').removeClass('green-border');
			$('#lascarfor').removeClass('green-border');
			$('#totadamt').removeClass('green-border');
			$('#totadcount').removeClass('green-border');
			$('#totmrgpresent').removeClass('green-border');
			$('#ttetotadamt').removeClass('green-border');
			$('#totadcount').removeClass('green-border');
			$('#totafnpresent').removeClass('green-border');
			$('#totafnab').removeClass('green-border');
			$('#totafn').removeClass('green-border');
			$('#totpresent').removeClass('green-border');
			$('#totmrgab').removeClass('green-border');
			$('#totmrg').removeClass('green-border');
			$('#totpresentamt').removeClass('green-border');
			$('#totpresent').removeClass('green-border');
			$('#perdaysal').removeClass('green-border');
			$('#sastandemplist').removeClass('green-border');
			$('#udatevalue').removeClass('green-border');
			$('#lunlamt').removeClass('green-border');
		$.ajax({
			type:"POST",
		     url:"AddSalarytoPDEMP",
		     async: false,
		     data: "datevalue="+datevalue+"&empid="+empid+
		     "&totpresent="+totpresent+"&totafnpresent="+totafnpresent+
			 "&perdaysal="+perdaysal+"&totmrg="+totmrg+"&totmrgab="+totmrgab
			 +"&totmrgpresent="+totmrgpresent+"&totafn="+totafn+"&totafnab="+totafnab
			 +"&totpresentamt="+totpresentamt+"&totadcount="+totadcount+"&ttetotadamt="+ttetotadamt+"&loadunloadamt="+loadunloadamt
		     +"&lascarfor="+lascarfor+"&amttored="+amttored+"&finalsalary="+paysal+"&premthsalhol="+premthsalhol+
		     "&precarfor="+lascarfor+"&thismonthcarfor="+thismonthcarfor+"&grandsal="+grandsal+"&statusfix="+statusfix,
		      success: function(data){
		      $('.content-wrapper').html(data);
		}
		});
		
		}
		}
	 
}

$(document).ready(function(){
	  $("#pdempholdsal").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "pdempsetholdforsal.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});


function setpdempsalhold(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	
	$('#grdsal').remove();
	$('.grdsal').remove();
	
	$('#statusvalue').remove();
	$('.statusvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();

	$('.hiddensalid').remove();
	$('#hiddensalid').remove();
	
	$('#statusvalue, .statusvalue').find('label').remove();
	$('#grdsal, .grdsal').find('label').remove();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetPDEmpDateSalaryInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#grdsal').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#kgemplist').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary Value</label><input class="form-control p-0" type="text" disabled="disabled" id="grdsal" name="grdsal" style="color:red;font-size:30px;font-weight:bold;" value="'+element.hsempgrandtotalsal+'"/></div>')
              $('#grdsal').after('<div class="form-group p-0 statusvalue"><label for="statusvalue">Set Salary Status</label><select class="form-control" id="statusvalue" name="statusvalue"><option value="">Select value</option><option value="hold">Hold</option></select></div>')
              $('#statusvalue').after('<div class="form-group p-0 hiddensalid"><input class="form-control p-0" type="hidden" id="hiddensalid" name="hiddensalid" value="'+element.hsempsalid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.hsempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#grdsal').append('error')
              	               }
          });
	}
	
	}

function setpdempholdsalary()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#kgemplist').val();
	let salid=$(':hidden#hiddensalid').val();
	let grandtotsal=$('#grdsal').val();
	let salstatus=$('#statusvalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
		}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#kgemplist').addClass('green-border');
		  alert("Select Proper Employee");
		}
		else if(salid === 'null' || salid === '' || salid === null || salid===0)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
		
		  alert("Refresh the page and try again");
		}
	
		else if(grandtotsal === 'null' || grandtotsal === '' || grandtotsal === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').addClass('green-border');
				alert("Refresh the page and try again");
		}
		else if(salstatus === 'null' || salstatus === '' || salstatus === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').removeClass('green-border');
				$('#statusvalue').addClass('green-border');
				alert("Select Proper Salary status");
	}
		else{
			
			  dataString1="datevalue="+datevalue+"&empid="+empid+"&salid="+salid+"&grandtotsal="+grandtotsal+"&salstatus="+salstatus;
			  $.ajax({
		       type:"POST",
		        url:"AddPDEmpSalHold",
		        async: false,
		        data: dataString1,
		        
		        success: function(data){
		        	
		        	isFormValid1=data;
		        	 $("#statusvalue").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

$(document).ready(function(){
	  $("#pdholdsalreleased").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "pdholdsalreleased.jsp", 
	async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function getpdempidholdsal()
{
	let datevalue=$('#udatevalue').val();
	let statis='hold';
$(document).ready(function() {
	$('#sakgemplist').find('option').remove();
		/* $('#stuvalues').append('<tr><td>No Records found</td></tr>'); */

					$.ajax({
								method: "POST",
		                        url: "PDEmpHoldSalList?datevalue="+datevalue+"&statusvalue="+statis,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.hsalempid+'">'+element.hsalempcode+"-->"+element.hsalempname+'</option>';
		 	                  });
		 	                  $('#sakgemplist').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#sakgemplist').append('<option value="">No Values</option>');
		                        	               }
		                    });
		});
}

function getholdsalpdempdetail(empid)
{
	
	let datevalue=$('#udatevalue').val();
	let empidvalue=empid;
	
	$('#grdsal').remove();
	$('.grdsal').remove();
	
	$('#statusvalue').remove();
	$('.statusvalue').remove();
	$('#empohoto').remove();
	$('.empohoto').remove();

	$('.hiddensalid').remove();
	$('#hiddensalid').remove();
	
	$('#statusvalue, .statusvalue').find('label').remove();
	$('#grdsal, .grdsal').find('label').remove();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
}
	else{
		$('#udatevalue').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "GetPDEmpDateSalaryInfo",
              data:{empidvalue:empidvalue,datevalue:datevalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#grdsal').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
              $('#sakgemplist').after('<div class="form-group p-0 grdsal"><label for="grdsal">Grand Total Salary Value</label><input class="form-control p-0" type="text" disabled="disabled" id="grdsal" name="grdsal" style="color:red;font-size:30px;font-weight:bold;" value="'+element.hsempgrandtotalsal+'"/></div>')
              $('#grdsal').after('<div class="form-group p-0 statusvalue"><label for="statusvalue">Set Salary Status</label><select class="form-control" id="statusvalue" name="statusvalue"><option value="">Select value</option><option value="released">Released</option></select></div>')
              $('#statusvalue').after('<div class="form-group p-0 hiddensalid"><input class="form-control p-0" type="hidden" id="hiddensalid" name="hiddensalid" value="'+element.hsempsalid+'"/></div>')
              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.hsempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#grdsal').append('error')
              	               }
          });
	}
	
	}

function setpdholdsaltorelease()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#sakgemplist').val();
	let salid=$(':hidden#hiddensalid').val();
	let grandtotsal=$('#grdsal').val();
	let salstatus=$('#statusvalue').val();
		if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
	$('#udatevalue').addClass('green-border');
	  alert("Select proper date");
		}
		else if(empid === 'null' || empid === '' || empid === null || empid===0)
		{
				$('#udatevalue').removeClass('green-border');
		$('#sakgemplist').addClass('green-border');
		  alert("Select Proper Employee");
		}
		else if(salid === 'null' || salid === '' || salid === null || salid===0)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
		
		  alert("Refresh the page and try again");
		}
	
		else if(grandtotsal === 'null' || grandtotsal === '' || grandtotsal === null)
		{
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').addClass('green-border');
				alert("Refresh the page and try again");
		}
		else if(salstatus === 'null' || salstatus === '' || salstatus === null)
		{getonthatdayadvancedetails
				$('#udatevalue').removeClass('green-border');
				$('#kgemplist').removeClass('green-border');
				$('#grdsal').removeClass('green-border');
				$('#statusvalue').addClass('green-border');
				alert("Select Proper Salary status");
	}
		else{
			
			  dataString1="datevalue="+datevalue+"&empid="+empid+"&salid="+salid+"&grandtotsal="+grandtotsal+"&salstatus="+salstatus;
			  $.ajax({
		       type:"POST",
		        url:"PDEmpSalHoldtoRelease",
		        async: false,
		        data: dataString1,
		        success: function(data){
		         	isFormValid1=data;
		        	 $("#statusvalue").attr("disabled", true);
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

$(document).ready(function(){
	  $("#pddatesessreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"pdsinglesessionreport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function viewpddatewreport()
{
$(document).ready(function() {
	    let datevalue=$('#datereport').val();
	    let sessionid=$('#atsess').val();
	    let sessionvalue=$("#atsess>option:selected").text();
	    if(datevalue==='null' || datevalue===''||datevalue===null)
		  {
		  alert("Choose proper date");
		  $('#datereport').addClass('green-border');
		  $("#datereport").fadeIn("slow");
		return false;
		  }
	    else if(sessionvalue==='null' || sessionvalue===''||sessionvalue===null)
		  {
		  alert("Choose proper session");
		  $('#atsess').addClass('green-border');
		  $("#atsess").fadeIn("slow");
		return false;
		  }
	    else
	    	{
	    	  $('#datereport').removeClass('green-border');
	    	  $('#atsess').removeClass('green-border');
	    $.ajax({
	    	url:"pdsinglesessionreport.jsp?datevalue="+datevalue+"&atsess="+sessionvalue+"&sessionid="+sessionid, 
	    	type:"post",
	    	data:"datevalue="+datevalue+"&atsess="+sessionvalue+"&sessionid="+sessionid,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

$(document).ready(function(){
	  $("#pddatedatereport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"pdsingledatereport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function viewpdsdatewreport()
{
$(document).ready(function() {
	    let datevalue=$('#datereport').val();
	   /*
		 * let sessionid=$('#atsess').val(); let
		 * sessionvalue=$("#atsess>option:selected").text();
		 */
	    if(datevalue==='null' || datevalue===''||datevalue===null)
		  {
		  alert("Choose proper date");
		  $('#datereport').addClass('green-border');
		  $("#datereport").fadeIn("slow");
		return false;
		  }
	   /*
		 * else if(sessionvalue==='null' ||
		 * sessionvalue===''||sessionvalue===null) { alert("Choose proper
		 * session"); $('#atsess').addClass('green-border');
		 * $("#atsess").fadeIn("slow"); return false; }
		 */
	    else
	    	{
	    	  $('#datereport').removeClass('green-border');
	    	 // $('#atsess').removeClass('green-border');
	    $.ajax({
	    	url:"pdsingledatereport.jsp?datevalue="+datevalue, 
	    	type:"post",
	    	data:"datevalue="+datevalue,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

$(document).ready(function(){
	  $("#pddaterangreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"pddaterangereport.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function viewpdsdaterangereport()
{
$(document).ready(function() {
	    let startdate=$('#datereport1').val();
	    let enddate=$('#datereport2').val();
	   
	    if(startdate==='null' || startdate===''||startdate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport1').addClass('green-border');
		  $("#datereport1").fadeIn("slow");
		return false;
		  }
	    else if(enddate==='null' || enddate===''||enddate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport2').addClass('green-border');
		  $("#datereport2   ").fadeIn("slow");
		return false;
		  }
	    
	    else
	    	{
	    	  $('#datereport1').removeClass('green-border');
	    	  $('#datereport2').removeClass('green-border');
	    	 
	    $.ajax({
	    	url:"pddaterangereport.jsp?startdate="+startdate+"&enddate="+enddate, 
	    	type:"post",
	    	data:"startdate="+startdate+"&enddate="+enddate,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

$(document).ready(function(){
	  $("#pdgetsalaryreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "pdempsalaryhistory.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}
});
});
});

function getpdsalarydetails()
{
	let udatevalue=$('#udatevalue').val();
		
  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
  		{
  				
  		$('#udatevalue').addClass('green-border');
  		  alert("Select proper date");
  				}
  		
  		else
  			{
  			$('#udatevalue').removeClass('green-border');
  		
  			dataString="udatevaluer="+udatevalue;
  					$.ajax({
  						        type:"POST",
  						        url:"pdempsalaryhistory.jsp",
  						        async: false,
  						        data: dataString,
  						        success: function(data){
  						        $('.content-wrapper').html(data);
  						   }
  						 });
  					}     
}

$(document).ready(function(){
	  $("#pdloadunload").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"pdaddloadunload.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addpdloadunloadentry()
{
	$.ajax({url:"pdaddentryloadunload.jsp", async: false, success: function(result){
		$(".pdentry").html(result);
		}});
}

function pdvalueloadedpage()
{
	let datevalue=$('#udatevalue').val();
	let type=$('#type').val();
	let amount=$('#amountvalue').val();
	let description=$('#description').val();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
				
		$('#udatevalue').addClass('green-border');
		  alert("Select proper date");
		  return false;
				}
	
	else if(type === 'null' || type === '' || type === null)
	{
	$('#type').addClass('green-border');
	$('#udatevalue').removeClass('green-border');
	  alert("Select proper type");
	  return false;
			}
	else if(amount === 'null' || amount === '' || amount === null)
	{
	$('#amountvalue').addClass('green-border');
	$('#udatevalue').removeClass('green-border');
	$('#type').removeClass('green-border');
	  alert("Enter proper amount");
	  return false;
		}
	else if(description === 'null' || description === '' || description === null)
	{
	$('#description').addClass('green-border');
	$('#amountvalue').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	$('#type').removeClass('green-border');
	  alert("Enter proper description");
	  return false;
		}
	else
		{
		$('#description').removeClass('green-border');
		$('#amountvalue').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		$('#type').removeClass('green-border');
		dataString="datevalue="+datevalue+"&type="+type+"&amount="+amount+"&description="+description;
	$.ajax({url:"pdaddentryvalueaddedpage.jsp", 
		data:dataString,
		async: false, success: function(result){
		$(".pdentry").html(result);
		}});
}
}

function backtoprevious()
{
	$.ajax({url:"pdaddloadunload.jsp", async: false, success: function(result){
		$(".content-wrapper").html(result);
		}});
}

function pdvalueloadedpage()
{
	let datevalue=$('#udatevalue').val();
	let type=$('#type').val();
	let amount=$('#amountvalue').val();
	let description=$('#description').val();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
				
		$('#udatevalue').addClass('green-border');
		  alert("Select proper date");
		  return false;
				}
	
	else if(type === 'null' || type === '' || type === null)
	{
	$('#type').addClass('green-border');
	$('#udatevalue').removeClass('green-border');
	  alert("Select proper type");
	  return false;
			}
	else if(amount === 'null' || amount === '' || amount === null)
	{
	$('#amountvalue').addClass('green-border');
	$('#udatevalue').removeClass('green-border');
	$('#type').removeClass('green-border');
	  alert("Enter proper amount");
	  return false;
		}
	else if(description === 'null' || description === '' || description === null)
	{
	$('#description').addClass('green-border');
	$('#amountvalue').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	$('#type').removeClass('green-border');
	  alert("Enter proper description");
	  return false;
		}
	else
		{
		$('#description').removeClass('green-border');
		$('#amountvalue').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		$('#type').removeClass('green-border');
		dataString="datevalue="+datevalue+"&type="+type+"&amount="+amount+"&description="+description;
	$.ajax({url:"pdaddentryvalueaddedpage.jsp", 
		data:dataString,
		async: false, success: function(result){
		$(".pdentry").html(result);
		}});
}
}

function pdempaddloadunloadamount()
{
	let datevalue=$('#udatevalue').val();
	let type=$('#type').val();
	let amount=$('#amountvalue').val();
	let description=$('#description').val();
	let empid=$('#empbulkid').val();
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
				
		$('#udatevalue').addClass('green-border');
		  alert("Select proper date");
		  return false;
				}
	
	else if(type === 'null' || type === '' || type === null)
	{
	$('#type').addClass('green-border');
	$('#udatevalue').removeClass('green-border');
	  alert("Select proper type");
	  return false;
			}
	else if(amount === 'null' || amount === '' || amount === null)
	{
	$('#amountvalue').addClass('green-border');
	$('#udatevalue').removeClass('green-border');
	$('#type').removeClass('green-border');
	  alert("Enter proper amount");
	  return false;
		}
	else if(description === 'null' || description === '' || description === null)
	{
	$('#description').addClass('green-border');
	$('#amountvalue').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	$('#type').removeClass('green-border');
	  alert("Enter proper description");
	  return false;
		}
	
	
	else if(empid === 'null' || empid === '' || empid === null)
	{
	$('#empbulkid').addClass('green-border');
	$('#amountvalue').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	$('#type').removeClass('green-border');
	$('#description').removeClass('green-border');
	  alert("Select proper Employee");
	  return false;
		}
	else
		{
		$('#empbulkid').removeClass('green-border');
		$('#description').removeClass('green-border');
		$('#amountvalue').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		$('#type').removeClass('green-border');
		
		var dataString="datevalue="+datevalue+"&type="+type+"&amount="+amount+"&description="+description+"&empid="+empid;
		console.log(dataString);
	$.ajax({
		type:"POST",
		url:"AddPDEmpLoadandUnloadAmount?datevalue="+datevalue+"&type="+type+"&amount="+amount+"&description="+description+"&empid="+empid, 
		data:dataString,
		async: false, 
		success:function(data){
		$(".content-wrapper").html(data);
		}
	});
}
}

$(document).ready(function(){
	  $("#moleave").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"moleave.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addmoleaveapply()
{
	$.ajax({url:"moleaveapply.jsp", async: false, success: function(result){
		$(".pdentry").html(result);
		}});
}

function addapplymoattence()
{
	let datevalue=$('#udatevalue').val();
	let empid=$('#empidvalue').val();
	let type=$('#type').val();
	let reason=$('#reason').val();
	let informdate=$('#informdate').val();
	let status="applied";
	//alert(empid);
	
	if(datevalue === 'null' || datevalue === '' || datevalue === null)
		{
				
		$('#udatevalue').addClass('green-border');
		  alert("Select leave proper date");
		  return false;
				}
	
	if(informdate === 'null' || informdate === '' || informdate === null)
	{
			
	$('#informdate').addClass('green-border');
	$('#udatevalue').removeClass('green-border');
	  alert("Select proper informed date");
	  return false;
			}
	else if(empid === 'null' || empid === '' || empid === null || empid===0)
	{
	$('#empidvalue').addClass('green-border');
	$('#informdate').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	  alert("Select proper employee");
	  return false;
		}
	else if(type === 'null' || type === '' || type === null)
	{
	$('#type').addClass('green-border');
	$('#empidvalue').removeClass('green-border');
	$('#informdate').removeClass('green-border');
	$('#udatevalue').removeClass('green-border');
	  alert("Select proper type");
	  return false;
			}
	
	else if(reason === 'null' || reason === '' || reason === null)
	{
	$('#reason').addClass('green-border');
	$('#udatevalue').removeClass('green-border');
	$('#informdate').removeClass('green-border');
	$('#empidvalue').removeClass('green-border');
	$('#type').removeClass('green-border');
	  alert("Enter proper reason");
	  return false;
		}
	
	
	else
		{
		$('#empidvalue').removeClass('green-border');
		$('#reason').removeClass('green-border');
		$('#informdate').removeClass('green-border');
		$('#udatevalue').removeClass('green-border');
		$('#type').removeClass('green-border');
		
		var dataString="datevalue="+datevalue+"&type="+type+"&reason="+reason+
		"&empid="+empid+"&status="+status+"&informdate="+informdate;

		$.ajax({
			type:"POST",
			url:"AddMOAttendance",
			data:dataString,
			async: false, 
			success:function(data){
			$(".content-wrapper").html(data);
			}
		});
	}
	}

function deletethemoattendance(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteMOAttendance",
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

function modaterangereport()
{
	$.ajax({url:"modaterangeattendancereport.jsp", async: false, success: function(result){
		$(".pdentry").html(result);
		}});
}

function modaterangedetailsreport()
{
$(document).ready(function() {
	    let startdate=$('#datereport1').val();
	    let enddate=$('#datereport2').val();
	   
	    if(startdate==='null' || startdate===''||startdate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport1').addClass('green-border');
		  $("#datereport1").fadeIn("slow");
		return false;
		  }
	    else if(enddate==='null' || enddate===''||enddate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport2').addClass('green-border');
		  $("#datereport2   ").fadeIn("slow");
		return false;
		  }
	    
	    else
	    	{
	    	  $('#datereport1').removeClass('green-border');
	    	  $('#datereport2').removeClass('green-border');
	    	 
	    $.ajax({
	    	url:"modaterangeattendancereport.jsp?startdate="+startdate+"&enddate="+enddate, 
	    	type:"post",
	    	data:"startdate="+startdate+"&enddate="+enddate,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

function deletethemoattendanceentry(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteMOAttendance",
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


function addapproveforappliedcandidates()
{
	$.ajax({url:"moleaveapprove.jsp", async: false, success: function(result){
		$(".pdentry").html(result);
		}});
}

function updatemoattendance(id) {

    if (confirm("Are you sure?, Do you want to rejct this?")) {
    	var value=id;
    	var setstatus='rejected';
    		$.ajax({
    		url:"UpdateMOAttendance",
    		type:"post",
    		data:"molid="+value+"&status="+setstatus,
    		async: false,
    		success:function(data){
    		$(".content-wrapper").html(data);
    		}
    		
    		});
    }
    return false;
}

function updateapprovemoattendance(id) {

    if (confirm("Are you sure?, Do you want to approve this?")) {
    	var value=id;
    	var setstatus='approved';
    		$.ajax({
    		url:"UpdateMOAttendance",
    		type:"post",
    		data:"molid="+value+"&status="+setstatus,
    		async: false,
    		success:function(data){
    		$(".content-wrapper").html(data);
    		}
    		
    		});
    }
    return false;
}

function deletemoattendancebymd(id) {

    if (confirm("Are you sure?, Do you want to cancel this?")) {
    	var value=id;
    	var setstatus='canceled';
    		$.ajax({
    		url:"DeleteMOAttendance",
    		type:"post",
    		data:"values="+value+"&status="+setstatus,
    		async: false,
    		success:function(data){
    		$(".content-wrapper").html(data);
    		}
    		
    		});
    }
    return false;
}

function backmoattendance()
{
	$.ajax({url:"moleave.jsp", async: false, success: function(result){
		$(".content-wrapper").html(result);
		}
	});
}

function getempphotobasedempid(empid)
{

let empidvalue=empid;

$('#empohoto').remove();
$('.empohoto').remove();	


	$.ajax({
	     method: "GET",
              url: "GetEmployeeInfo",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	}



function permanentadd() {

    if (confirm("Are you sure?, Do you want to permanently add these records?")) {
    	var value='one';
    	
    		$.ajax({
    		url:"PermanentAddRecords",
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


function deletetempdata(empcode) {

    if (confirm("Are you sure?, Do you want to permanently delete this record?")) {
    	var value=empcode;
    	
    		$.ajax({
    		url:"DeleteTempDataLoadUnload",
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


function pdloadandunloadupdate()
{
	$.ajax({url:"pdloadingunloadingupdate.jsp", async: false, success: function(result){
		$(".pdentry").html(result);
		}
	});
}

function detailsofloadunload()
{
$(document).ready(function() {
	    let startdate=$('#datereport1').val();
	    //let enddate=$('#datereport2').val();
	   
	    if(startdate==='null' || startdate===''||startdate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport1').addClass('green-border');
		  $("#datereport1").fadeIn("slow");
		return false;
		  }
	   /* else if(enddate==='null' || enddate===''||enddate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport2').addClass('green-border');
		  $("#datereport2   ").fadeIn("slow");
		return false;
		  }*/
	    
	    else
	    	{
	    	  $('#datereport1').removeClass('green-border');
	    	 // $('#datereport2').removeClass('green-border');
	    	 
	    $.ajax({
	    	url:"pdloadingunloadingupdate.jsp?startdate="+startdate, 
	    	type:"post",
	    	data:"startdate="+startdate,
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

$(document).ready(function(){
	
	$(".pdloadunloadedit").click(function(){
	var valueofgetstr=$(this).attr('id'); 
		 	
	$.ajax({
	url:"pdloadingunloadingupdate.jsp",
	type:"post",
	data:"valueofgetstr="+valueofgetstr,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});


function updatepdemploadunload()
{
	let updluid=$('#updluid').val();
	let type=$('#utype').val();
	let amount=$('#uamount').val();
	let description=$('#udescription').val();
	
		if(updluid === 'null' || updluid === '' || updluid === null)
	{
	  alert("Refresh the whole page and try again");
	}
		else if(type === 'null' || type === '' || type === null || type===0)
		{
				$('#utype').addClass('green-border');
			  alert("Enter Proper type");
	}
			
		else if(amount === 'null' || amount === '' || amount === null)
		{
			$('#utype').removeClass('green-border');
			$('#uamount').addClass('green-border');
	
		  alert("Enter proper amount");
	}
		else if(description === 'null' || description === '' || description === null)
		{
			$('#utype').removeClass('green-border');
			$('#udescription').addClass('green-border');
			$('#uamount').removeClass('green-border');
		  alert("Enter proper description");
	}
		else{
			 dataString1="updluid="+updluid+"&type="+type+"&amount="+amount+"&description="+description;
			  $.ajax({
		       type:"POST",
		        url:"UpdatePDLoadUnloadDetails",
		        async: false,
		        data: dataString1,
		         success: function(data){
		        	$('.content-wrapper').html(data);
		   }
		 });
		}
}

function deleteloadunloadentry(pdluid)
{
    if (confirm("Are you sure?, Do you want to permanently delete this record?")) {
    	var value=pdluid;
    	
    		$.ajax({
    		url:"DeletePDLoadUnload",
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
function pdloadandunloadreport()
{

$.ajax({url:"pdloadingunloadingreport.jsp", async: false, success: function(result){
	$(".pdentry").html(result);
	}
});
}

function detailsofloadunloadreport()
{
$(document).ready(function() {
	    let startdate=$('#datereport1').val();
	    let enddate=$('#datereport2').val();
	   
	    if(startdate==='null' || startdate===''||startdate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport1').addClass('green-border');
		  $("#datereport1").fadeIn("slow");
		return false;
		  }
	    else if(enddate==='null' || enddate===''||enddate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport2').addClass('green-border');
		  $("#datereport2   ").fadeIn("slow");
		return false;
		  }
	    
	    else
	    	{
	    	  $('#datereport1').removeClass('green-border');
	    	  $('#datereport2').removeClass('green-border');
	    	 
	    $.ajax({
	    	url:"pdloadingunloadingreport.jsp?startdate="+startdate+"&enddate="+enddate, 
	    	type:"post",
	    	data:"startdate="+startdate+"&enddate="+enddate, 
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}



$(document).ready(function(){
	  $("#pddividesalary").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"pddividesalary.jsp", async: false, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});


function pdaddrelativebankdetails()
{
	$.ajax({url:"pdrelativebankaccountdetails.jsp", async: false, success: function(result){
		$(".pdentry").html(result);
		}});
}

function addpdempfreshrelativebankdetails()
{
	let empid=$('#empbulkid').val();
	let relname=$('#relname').val();
	let relation=$('#relation').val();
	let accname=$('#accname').val();
	let accno=$('#accno').val();
	let ifsc=$('#ifsc').val();
	let bankname=$('#bankname').val();
		
	if(empid === 'null' || empid === '' || empid === null)
	{
	$('#empbulkid').addClass('green-border');
	
	  alert("Select proper employee");
	  return false;
		}
		
	else if(relname === 'null' || relname === '' || relname === null)
		{
		$('#empbulkid').removeClass('green-border');
		$('#relname').addClass('green-border');
		  alert("Enter proper relative name");
		  return false;
				}
	
	else if(relation === 'null' || relation === '' || relation === null)
	{
	$('#relation').addClass('green-border');
	$('#empbulkid').removeClass('green-border');
	$('#relname').removeClass('green-border');
	  alert("Enter proper relation name");
	  return false;
			}
	else if(accname === 'null' || accname === '' || accname === null)
	{
	$('#accname').addClass('green-border');
	$('#relation').removeClass('green-border');
	$('#empbulkid').removeClass('green-border');
	$('#relname').removeClass('green-border');
	  alert("Enter proper Acount holder name");
	  return false;
		}
	else if(accno === 'null' || accno === '' || accno === null)
	{
	$('#accno').addClass('green-border');
	$('#accname').removeClass('green-border');
	$('#relation').removeClass('green-border');
	$('#empbulkid').removeClass('green-border');
	$('#relname').removeClass('green-border');
	  alert("Enter proper Account No.");
	  return false;
		}
	else if(ifsc === 'null' || ifsc === '' || ifsc === null)
	{
	$('#ifsc').addClass('green-border');
	$('#accno').removeClass('green-border');
	$('#accname').removeClass('green-border');
	$('#relation').removeClass('green-border');
	$('#empbulkid').removeClass('green-border');
	$('#relname').removeClass('green-border');
	  alert("Enter proper IFSC Code");
	  return false;
		}
	
	else if(bankname === 'null' || bankname === '' || bankname === null)
	{
	$('#bankname').addClass('green-border');
	$('#ifsc').removeClass('green-border');
	$('#accno').removeClass('green-border');
	$('#accname').removeClass('green-border');
	$('#relation').removeClass('green-border');
	$('#empbulkid').removeClass('green-border');
	$('#relname').removeClass('green-border');
	  alert("Enter proper Bank name");
	  return false;
		}
	
	else
		{
		$('#bankname').removeClass('green-border');
		$('#ifsc').removeClass('green-border');
		$('#accno').removeClass('green-border');
		$('#accname').removeClass('green-border');
		$('#relation').removeClass('green-border');
		$('#empbulkid').removeClass('green-border');
		$('#relname').removeClass('green-border');
		
		var dataString="empid="+empid+"&relname="+relname+"&relation="+relation+"&accname="+accname+"&accno="+accno+"&ifsc="+ifsc+"&bankname="+bankname;
		
	$.ajax({
		type:"POST",
		url:"AddPDEmployeeBankDetails?empid="+empid+"&relname="+relname+"&relation="+relation+"&accname="+accname+"&accno="+accno+"&ifsc="+ifsc+"&bankname="+bankname, 
		data:dataString,
		async: false, 
		success:function(data){
		$(".content-wrapper").html(data);
		}
	});
}
}

$(document).ready(function(){
	
	$(".pdrelativeupdate").click(function(){
	var valueofgetstr=$(this).attr('id'); 
		 	
	$.ajax({
	url:"pdrelativebankaccountdetails.jsp",
	type:"post",
	data:"valueofgetstr="+valueofgetstr,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

function updatepdrelativedetails()
{
	let pdrid=$('#pdrid').val();
	let urelname=$('#urelname').val();
	let urelation=$('#urelation').val();
	let uaccholdname=$('#uaccholdname').val();
	let ubankname=$('#ubankname').val();
	let uaccountno=$('#uaccountno').val();
	let uifsc=$('#uifsc').val();
	
	
	
		if(pdrid === 'null' || pdrid === '' || pdrid === null)
	{
	  alert("Refresh the whole page and try again");
	}
		else if(urelname === 'null' || urelname === '' || urelname === null || urelname===0)
		{
				$('#urelname').addClass('green-border');
			  alert("Check this field");
	}
			
		else if(urelation === 'null' || urelation === '' || urelation === null)
		{
			$('#urelation').removeClass('green-border');
			$('#urelname').addClass('green-border');
	
		  alert("Check this field");
	}
		else if(uaccholdname === 'null' || uaccholdname === '' || uaccholdname === null)
		{
			$('#uaccholdname').addClass('green-border');
			$('#urelation').removeClass('green-border');
			$('#urelname').removeClass('green-border');
		  alert("Check this field");
	}
		else if(ubankname === 'null' || ubankname === '' || ubankname === null || ubankname===0)
		{
				$('#ubankname').addClass('green-border');
				$('#uaccholdname').removeClass('green-border');
				$('#urelation').removeClass('green-border');
				$('#urelname').removeClass('green-border');
			  alert("Check this field");
	}
			
		else if(uaccountno === 'null' || uaccountno === '' || uaccountno === null)
		{
			
			$('#uaccountno').addClass('green-border');
			$('#ubankname').removeClass('green-border');
			$('#uaccholdname').removeClass('green-border');
			$('#urelation').removeClass('green-border');
			$('#urelname').removeClass('green-border');
		  alert("Check this field");
	}
		else if(uifsc === 'null' || uifsc === '' || uifsc === null)
		{
			$('#uifsc').addClass('green-border');
			$('#uaccountno').removeClass('green-border');
			$('#ubankname').removeClass('green-border');
			$('#uaccholdname').removeClass('green-border');
			$('#urelation').removeClass('green-border');
			$('#urelname').removeClass('green-border');
		  alert("Check this field");
	}
		
		
		else{
			 dataString1="pdrid="+pdrid+"&urelname="+urelname+"&urelation="+
			 urelation+"&uaccholdname="+uaccholdname+"&ubankname="+ubankname+"&uaccountno="+uaccountno+"&uifsc="+uifsc
			  $.ajax({
		       type:"POST",
		        url:"UpdatePDRelativeBankDetails",
		        async: false,
		        data: dataString1,
		         success: function(data){
		        	$('.content-wrapper').html(data);
		   }
		 });
		}
}


function deleterelativedetails(pdluid)
{
    if (confirm("Are you sure?, Do you want to permanently delete this record?")) {
    	var value=pdluid;
    	
    		$.ajax({
    		url:"DeletePDRelativeDetails",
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

function pdsharesalarytorelatives()
{
	$.ajax({url:"pdrelativesharesalary.jsp", async: false, success: function(result){
		$(".pdentry").html(result);
		}});
}

function getpdemprelativedetails(empid)
{
let empidvalue=empid;
let datevalue=$('#datevalue').val();
let empname=$("#empbulkid>option:selected").text();
$('#empohoto').remove();
$('.empohoto').remove();	
$('#relname option').remove();
$("#totsalary").val('0');
$("#availsalary").val('0');
/*$('.relname').remove();
$('#relname').remove();*/
if(datevalue=== 'null' || datevalue === '' || datevalue === null || datevalue===0)
	{
	$('#datevalue').addClass('green-border');
	$('#empbulkid').removeClass('green-border');
	  alert("Select proper date");
}
	
else if(empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue===0)
	{
	$('#empbulkid').addClass('green-border');
	  alert("Select proper employee");
}

else{
	$('#empbulkid').removeClass('green-border');
	
	$.ajax({
	     method: "GET",
              url: "GetEmployeePhoto",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               if(info1 == 0)
       	   {
       	  $('#empohoto').append('No Records')
       	   }
          else
       	   {
              $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });

              $('#photoget').after('<div class="form-group p-0 empohoto"><img src="'+element.qeukgempphoto+'" alt="image" id="empohoto" name="empohoto"  style="width:150px; height:150px;"></img></div>')
             
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empohoto').append('error')
              	               }
          });
	$.ajax({
		method: "GET",
        url: "GetPDEmpRelativeandSalaryDetails?empidvalue="+empidvalue+"&datevalue="+datevalue,
        dataType: 'json',
        success : function(json) {
         var info1=json.data;
         var sessionlistval;
         let pdtotalsalary1;
         let pdavailsalary1;
         sessionlistval = '<option value="'+empid+'">"'+empname+'" (Self)</option>';
         $.each(info1, function(index, element) {
            var info = element.jsonString;
            $.each(info1, function(index, element) {
            	 });  	                  
            sessionlistval += '<option value="'+element.pdrid+'">'+element.pdRelation+"-->"+element.pdrelationname+'</option>';
            pdtotalsalary1=element.pdtotalsalary;
            pdavailsalary1=element.pdavaiablesalary
            
         });
       $('#relname').append(sessionlistval);
       $("#totsalary").val(pdtotalsalary1);
       $("#availsalary").val(pdavailsalary1);
        },	                                          
        async: false,
        global: false,
        error: function () {
        	$('#relname').append('<option value="">No Values</option>');
        	$("#totsalary").val('ERROR');
        	$("#availsalary").val('ERROR');
        	               }
    });
	}
	
		
}

function remainingsalary(getvalue)
{
let sharevalue=parseInt(getvalue);	
let availablesalary=$('#availsalary').val();
let availsal=parseInt(availablesalary);
let difference=availablesalary-sharevalue;
if(availsal<sharevalue)
	{
	alert("Check the available salary. Limit exceed");
	$('#availsalary').addClass('green-border');
	$('#sharesalary').val('');
	$('#remsalary').val('');
	return false;
	}
else
	{
	$('#availsalary').removeClass('green-border');
	$('#remsalary').val(difference);
	}

}

function addpdemprelativebankdetails()
{
	let empid=$('#empbulkid').val();
	let personid=$('#relname').val();
	let datevalue=$('#datevalue').val();
	let totsalary=$('#totsalary').val();
	let sharesalary=$('#sharesalary').val();
			
	if(empid === 'null' || empid === '' || empid === null)
	{
	$('#empbulkid').addClass('green-border');
	
	  alert("Select proper employee");
	  return false;
		}
		
	else if(relname === 'null' || relname === '' || relname === null)
		{
		$('#empbulkid').removeClass('green-border');
		$('#relname').addClass('green-border');
		  alert("Enter proper relative name");
		  return false;
				}
	
	else if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#datevalue').addClass('green-border');
	$('#empbulkid').removeClass('green-border');
	$('#relname').removeClass('green-border');
	  alert("Enter proper date");
	  return false;
			}
	else if(totsalary === 'null' || totsalary === '' || totsalary === null)
	{
	$('#totsalary').addClass('green-border');
	$('#datevalue').removeClass('green-border');
	$('#empbulkid').removeClass('green-border');
	$('#relname').removeClass('green-border');
	  alert("Refresh the page and try again");
	  return false;
		}
	else if(sharesalary === 'null' || sharesalary === '' || sharesalary === null)
	{
	$('#sharesalary').addClass('green-border');
	$('#totsalary').removeClass('green-border');
	$('#datevalue').removeClass('green-border');
	$('#empbulkid').removeClass('green-border');
	$('#relname').removeClass('green-border');
	  alert("How much you shared? enter the value");
	  return false;
		}
	
	
	else
		{
		$('#sharesalary').removeClass('green-border');
		$('#totsalary').removeClass('green-border');
		$('#datevalue').removeClass('green-border');
		$('#empbulkid').removeClass('green-border');
		$('#relname').removeClass('green-border');
		
		var dataString="empid="+empid+"&personid="+personid+"&datevalue="+datevalue+"&totsalary="+totsalary+"&sharesalary="+sharesalary;
		
	$.ajax({
		type:"POST",
		url:"AddSharedSalarytoRelatives?empid="+empid+"&personid="+personid+"&datevalue="+datevalue+"&totsalary="+totsalary+"&sharesalary="+sharesalary, 
		data:dataString,
		async: false, 
		success:function(data){
		$(".content-wrapper").html(data);
		}
	});
}
}

function openpdsharesalary()
{
	$.ajax({url:"pdrelativesharesalary.jsp", async: false, success: function(result){
		$(".content-wrapper").html(result);
		}});
}

function backtosalarydividepage()
{
	$.ajax({url:"pddividesalary.jsp", 
		async: false, 
		success: function(result){
		$(".content-wrapper").html(result);
		}});

}

function pdsharesalaryreport()
{

$.ajax({url:"pdsharesalaryreportpage.jsp", async: false, success: function(result){
	$(".pdentry").html(result);
	}
});
}

function getsingledatesalaryreport()
{
$(document).ready(function() {
	    let startdate=$('#datereport1').val();
	    //let enddate=$('#datereport2').val();
	   
	    if(startdate==='null' || startdate===''||startdate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport1').addClass('green-border');
		  $("#datereport1").fadeIn("slow");
		return false;
		  }
	    /*else if(enddate==='null' || enddate===''||enddate===null)
		  {
		  alert("Choose proper date");
		  $('#datereport2').addClass('green-border');
		 // $("#datereport2").fadeIn("slow");
		return false;
		  }*/
	    
	    else
	    	{
	    	  $('#datereport1').removeClass('green-border');
	    	  //$('#datereport2').removeClass('green-border');
	    	 
	    $.ajax({
	    	url:"pdsharesalaryreportpage.jsp?startdate="+startdate, 
	    	type:"post",
	    	data:"startdate="+startdate, 
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

function deletepdsalaryentry(pdluid)
{
    if (confirm("Are you sure?, Do you want to permanently delete this record?")) {
    	var value=pdluid;
    	
    		$.ajax({
    		url:"DeletePDSalaryEntryfromShare",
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

function changeinadminpage()
{
	$.ajax({url:"changeinadminpage.jsp", 
		async: false, 
		success: function(result){
		$(".content-wrapper").html(result);
		}});

}

function checkpasswordforthevalue()
{
	let valuepass=$('#valuepass').val();
				
	if(valuepass === 'null' || valuepass === '' || valuepass === null)
	{
	$('#valuepass').addClass('green-border');
	
	  alert("Enter proper value");
	  return false;
		}
		
	else
		{
		$('#valuepass').removeClass('green-border');
				
		var dataString="valuepass="+valuepass;
		
	$.ajax({
		type:"POST",
		url:"ChecktheProperValue?valuepass="+valuepass, 
		data:dataString,
		async: false, 
		success:function(data){
		$(".content-wrapper").html(data);
		}
	});
}
}

function changesindb()
{
	let description=$('#description').val();
				
	if(description === 'null' || description === '' || description === null)
	{
	$('#description').addClass('green-border');
	
	  alert("Enter proper description");
	  return false;
		}
		
	else
		{
		$('#description').removeClass('green-border');
				
		var dataString="description="+description;
		
	$.ajax({
		type:"POST",
		url:"ChangesinDB?description="+description, 
		data:dataString,
		async: false, 
		success:function(data){
		$(".content-wrapper").html(data);
		}
	});
}
	}

	function changesinquery()
	{
		
		$.ajax({
			type:"POST",
			url:"ChangesinQuery", 
			//data:dataString,
			async: false, 
			success:function(data){
			$(".content-wrapper").html(data);
			}
		});
	
	}	
	
	$(document).ready(function(){
		  $("#bdsalaryvoucher").unbind("click").click(function(e){
		  e.preventDefault();
		    e.stopPropagation();
	$.ajax({url: "bdsalaryvoucher.jsp", async: false, success: function(result){
	$(".content-wrapper").html(result);
	}});
	});
	});

	function getbdsalaryvoucherdetails()
	{
		let udatevalue=$('#udatevalue').val();
			
	  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
	  		{
	  				
	  		$('#udatevalue').addClass('green-border');
	  		  alert("Select proper date");
	  				}
	  		
	  		else
	  			{
	  			$('#udatevalue').removeClass('green-border');
	  		
	  			dataString="udatevaluer="+udatevalue;
	  					$.ajax({
	  						        type:"POST",
	  						        url:"bdsalaryvoucher.jsp",
	  						        async: false,
	  						        data: dataString,
	  						        success: function(data){
	  						        $('.content-wrapper').html(data);
	  						   }
	  						 });
	  					}     
	}

	$(document).ready(function(){
		  $("#ttsalaryvoucher").unbind("click").click(function(e){
		  e.preventDefault();
		    e.stopPropagation();
	$.ajax({url: "ttsalaryvoucher.jsp", async: false, success: function(result){
	$(".content-wrapper").html(result);
	}});
	});
	});
	
	function getttsalaryvoucherdetails()
	{
		let udatevalue=$('#udatevalue').val();
			
	  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
	  		{
	  				
	  		$('#udatevalue').addClass('green-border');
	  		  alert("Select proper date");
	  				}
	  		
	  		else
	  			{
	  			$('#udatevalue').removeClass('green-border');
	  		
	  			dataString="udatevaluer="+udatevalue;
	  					$.ajax({
	  						        type:"POST",
	  						        url:"ttsalaryvoucher.jsp",
	  						        async: false,
	  						        data: dataString,
	  						        success: function(data){
	  						        $('.content-wrapper').html(data);
	  						   }
	  						 });
	  					}     
	}
	
	
	$(document).ready(function(){
		  $("#pdsalaryvoucher").unbind("click").click(function(e){
		  e.preventDefault();
		    e.stopPropagation();
	$.ajax({url: "pdsalaryvoucher.jsp", async: false, success: function(result){
	$(".content-wrapper").html(result);
	}});
	});
	});
	
	function getpdsalaryvoucherdetails()
	{
		let udatevalue=$('#udatevalue').val();
			
	  		if(udatevalue === 'null' || udatevalue === '' || udatevalue === null)
	  		{
	  				
	  		$('#udatevalue').addClass('green-border');
	  		  alert("Select proper date");
	  				}
	  		
	  		else
	  			{
	  			$('#udatevalue').removeClass('green-border');
	  		
	  			dataString="udatevaluer="+udatevalue;
	  					$.ajax({
	  						        type:"POST",
	  						        url:"pdsalaryvoucher.jsp",
	  						        async: false,
	  						        data: dataString,
	  						        success: function(data){
	  						        $('.content-wrapper').html(data);
	  						   }
	  						 });
	  					}     
	}
	
	$(document).ready(function(){
		  $("#machinedetail").unbind("click").click(function(e){
		  e.preventDefault();
		    e.stopPropagation();
	$.ajax({url:"machinedetails.jsp", async: false, success: function(result){
	$(".content-wrapper").html(result);
	}});
	});
	});
	
	//VALIDATION
	$(document).on('blur','[data-validator]',function (){
		new Validator($(this),
				{
	        language : {
	        	regex : 'The {label} should be like this LAMF or LAMS and FOUR CHARACTERS {param0}'
	        }
	        });
	});
	
	
	
	
	function addmachinelocation()
	{
		//let catgoryid=$('#catgoryid').val();
	  let location=$('#location').val();
	  let comcode=$('#comcode').val();
	 
	  
	if(location === 'null' || location === '' || location === null)
			{
			alert("Enter the Location");
			$('#location').addClass('green-borderes');
			return false;
			}

	else if(comcode === 'null' || comcode === '' || comcode === null || comcode.length===0)
		{
		alert("Enter common Machine Location code Eg. LAMF");
		$('#comcode').addClass('green-border');
		$('#location').removeClass('green-border');
		return false;
		}
	else{
		 
			$('#location').removeClass('green-border');
			$('#comcode').removeClass('green-border');

		   var dataString="location="+location+"&comcode="+comcode;
		  $.ajax({
	   type:"POST",
	    url:"AddMachine",
	    async: false,
	    data: dataString,
	    success: function(data){
	    $('.content-wrapper').html(data);
	}
	});
	}
	}
	
	function viewmachinelocation()
	{
		$.ajax({url:"viewmachinelocation.jsp", async: false, success: function(result){
			$("#insidestockitemlist").html(result);
			}});
	}
	
	function backtomachineprofile()
	{
		$.ajax({url:"machinedetails.jsp", async: false, success: function(result){
			$(".content-wrapper").html(result);
			}});
	}
	
	
	function addindividualmachineid()
	{
		$.ajax({url:"addindividualmachineid.jsp", async: false, success: function(result){
			$("#insidestockitemlist").html(result);
			}});
	}
	
	function getlastmachineid()
	{
			$(document).ready(function() {
			$('#machineid, .machineid').find('input').remove();
			$('#machineid, .machineid').find('label').remove();
			$('.machineid').remove();
			let mlid=$('#locationforid').val();
			$.ajax({
							method:'POST',
				            url: "GetMachineIDIncre",
				            data:{mlid:mlid},
				              dataType: 'json',
				              success : function(json) {
				 	          var info1=json.data;
				 	         $.each(info1, function(index, element) {
					           $('#locationforid').after('<div class="form-group p-0 machineid"><label for="machineid">Machine ID</label><input class="form-control" type="text" id="machineid" name="machineid"style="color:red;font-weight: bold;font-size:25px;" value="'+element.empcodevalue+'" readonly/></div>');
					          });
				            },	                                          
				            async: false,
				           global: false,
				           error: function () {
				        	   $('#locationforid').after('<input type="text" disabled="disabled" value="No Value"/>');
					 	       }
				          });
				});
	}
	
	function addindimachineid()
	{
		//let catgoryid=$('#catgoryid').val();
	  let location=$('#locationforid').val();
	  let machineid=$('#machineid ').val();
	 
	  
	if(location === 'null' || location === '' || location === null)
			{
			alert("Select the Location");
			$('#locationforid').addClass('green-border');
			return false;
			}

	else if(machineid === 'null' || machineid === '' || machineid === null || machineid.length===0)
		{
		alert("Select the Location");
		$('#locationforid').addClass('green-borderes');
		$('#machineid').removeClass('green-borderes');
		return false;
		}
	else{
		 	$('#locationforid').removeClass('green-borderes');
			$('#machineid').removeClass('green-borderes');

		   var dataString="location="+location+"&machineid="+machineid;
		  $.ajax({
	   type:"POST",
	    url:"AddMachineID",
	    async: false,
	    data: dataString,
	    success: function(data){
	    $('.content-wrapper').html(data);
	}
	});
	}
	}
	
	function allotmachinetoemp()
	{
		$.ajax({url:"allotmachinetomoemp.jsp", async: false, success: function(result){
			$("#insidestockitemlist").html(result);
			}});
	}
	
	function getmoempphoto(empidvalue)
	{
		$('.moempphoto').remove();
		$('#moempphoto').remove();
	$.ajax({
	     method: "GET",
           url: "GetEmployeeInfo",
           data:{empidvalue:empidvalue},
           dataType: 'json',
           success : function(json) {
            var info1=json.data;
            if(info1 == 0)
    	   {
          	  $('#moempphoto').append('No Records');
    	   }
       else
    	   {
           $.each(info1, function(index, element) {
           var info = element.jsonString;
           $.each(info1, function(index, element) {
          	 
           });

           $('#moemployeephoto').after('<div class="form-group moempphoto zoomimg"><img src="'+element.qeukgempphoto+'" id="moempphoto" alt="Mo Emp. Photo" caption="Mo Photo" style="width:150px; height:150px;margin:20px 20px 0 20px;"/></div>');
          
          });
    	   }
           },
           async: false,
           global: false,
           error: function () {
          	 
          	 $('#moempphoto').append('No Records');
           	               }
       });
	}
	
	function addemptomomachine()
	{
		//let catgoryid=$('#catgoryid').val();
	  let moempid=$('#moempid').val();
	  let machineid=$('#machineid ').val();
	 
	  
	if(moempid === 'null' || moempid === '' || moempid === null)
			{
			alert("Select the Employee First");
			$('#moempid').addClass('green-border');
			return false;
			}

	else if(machineid === 'null' || machineid === '' || machineid === null || machineid.length===0)
		{
		alert("Select the Machine id");
		$('#moempid').removeClass('green-border');
		$('#machineid').addClass('green-border');
		return false;
		}
	else{
		 	$('#moempid').removeClass('green-border');
			$('#machineid').removeClass('green-border');

		   var dataString="moempid="+moempid+"&machineid="+machineid;
		  $.ajax({
	   type:"POST",
	    url:"AllotMachinetoMoEmp",
	    async: false,
	    data: dataString,
	    success: function(data){
	    $('.content-wrapper').html(data);
	}
	});
	}
	}
	
	function interchangemoemp()
	{
		$.ajax({url:"interchangemoemptomachines.jsp", async: false, success: function(result){
			$("#insidestockitemlist").html(result);
			}});
	}
	
	function fgetmoempphoto(empidvalue)
	{
		$('.fmoempphoto').remove();
		$('#fmoempphoto').remove();
		 $('#fmachineid').val('');
         $('#fstartdate').val('');
         $('#ftotalkg').val('');
         $('#fhiddenmid').val('');
         $('#fhiddenmkuid').val('');
		
		let empid=$('#fmoempid').val();
		//alert(empid+empidvalue);
	$.ajax({
	     method: "GET",
           url: "GetEmployeeMachineInfo",
           data:{empidvalue:empidvalue},
           dataType: 'json',
           success : function(json) {
            var info1=json.data;
            if(info1 == 0)
    	   {
          	  $('#fmoempphoto').append('No Records');
    	   }
       else
    	   {
           $.each(info1, function(index, element) {
           var info = element.jsonString;
           $.each(info1, function(index, element) {
          	 
           });

           $('#fmoemployeephoto').after('<div class="form-group fmoempphoto zoomimg"><img src="'+element.maempphoto+'" id="fmoempphoto" alt="Mo Emp. Photo" caption="Mo Photo" style="width:150px; height:150px;margin:0px 20px 0 20px;"/></div>');
           $('#fmachineid').val(element.maempmachinecode);
           $('#fstartdate').val(element.maempmachinestartdate);
           $('#ftotalkg').val(element.maempmachinetotalkg);
           $('#fhiddenmid').val(element.maempmachinemid);
           $('#fhiddenmkuid').val(element.maempmachinemkuid);
           });
    	   }
           },
           async: false,
           global: false,
           error: function () {
          	 
          	 $('#fmoempphoto').append('No Records');
          	 $('#fmachineid').val('ERROR');
             $('#fstartdate').val('ERROR');
             $('#ftotalkg').val('ERROR');
             $('#fhiddenmid').val('ERROR');
             $('#fhiddenmkuid').val('ERROR');
           	               }
       });
	}
	
	function sgetmoempphoto(empidvalue)
	{
		$('.smoempphoto').remove();
		$('#smoempphoto').remove();
		 $('#smachineid').val('');
         $('#sstartdate').val('');
         $('#stotalkg').val('');
         $('#shiddenmid').val('');
         $('#shiddenmkuid').val('');
        
         	
		
		let empid=$('#smoempid').val();
		//alert(empid+empidvalue);
	$.ajax({
	     method: "GET",
           url: "GetEmployeeMachineInfo",
           data:{empidvalue:empidvalue},
           dataType: 'json',
           success : function(json) {
            var info1=json.data;
            if(info1 == 0)
    	   {
          	  $('#smoempphoto').append('No Records');
    	   }
       else
    	   {
           $.each(info1, function(index, element) {
           var info = element.jsonString;
           $.each(info1, function(index, element) {
          	 
           });

           $('#smoemployeephoto').after('<div class="form-group smoempphoto zoomimg"><img src="'+element.maempphoto+'" id="smoempphoto" alt="Mo Emp. Photo" caption="Mo Photo" style="width:150px; height:150px;margin:0px 20px 0 20px;"/></div>');
           $('#smachineid').val(element.maempmachinecode);
           $('#sstartdate').val(element.maempmachinestartdate);
           $('#stotalkg').val(element.maempmachinetotalkg);
           $('#shiddenmid').val(element.maempmachinemid);
           $('#shiddenmkuid').val(element.maempmachinemkuid);
           });
    	   }
           },
           async: false,
           global: false,
           error: function () {
          	 
          	 $('#smoempphoto').append('No Records');
          	 $('#smachineid').val('ERROR');
             $('#sstartdate').val('ERROR');
             $('#stotalkg').val('ERROR');
             $('#shiddenmid').val('ERROR');
             $('#shiddenmkuid').val('ERROR');
           	               }
       });
	}
	
	function addinterchangemoemp()
	{
	  let fmkuid=$('#fhiddenmkuid').val();
	  let fempid=$('#fmoempid').val();
	  let smkuid=$('#shiddenmkuid').val();
	  let sempid=$('#smoempid').val();
	  
	 let firstmid=$('#fhiddenmid').val();
	 let secondmid=$('#shiddenmid').val();
	  
	  let fmachineid=$('#fmachineid').val();
	  let smachineid=$('#smachineid').val();
	  
	  if(fempid === 'null' || fempid === '' || fempid === null || fmkuid=== 'null' || fmkuid === '' || fmkuid === null)
		  {
		  alert("Select the employee first");
		  $('#fmoempid').addClass('green-border');
		  return false;
		  }
	  else if(sempid === 'null' || sempid === '' || sempid === null || smkuid === 'null' || smkuid === '' || smkuid === null)
	  {
	  alert("Select the employee first");
	  $('#fmoempid').removeClass('green-border');
	  $('#smoempid').addClass('green-border');
	  return false;
	  }
	  
	  else if(firstmid === 'null' || firstmid === '' || firstmid === null || secondmid === 'null' || secondmid === '' || secondmid === null)
	  {
	  alert("Refresh the page and try again");
	  return false;
	  }
	  
	  else if(fempid == sempid)
			{
			alert("Watch out! Same employees");
			$('#fmoempid').addClass('green-border');
			$('#smoempid').addClass('green-border');
			return false;
			}
	  else{
		$('#fmoempid').removeClass('green-border');
		$('#smoempid').removeClass('green-border');

		   var dataString="fmkuid="+fmkuid+"&fempid="+fempid+"&smkuid="+smkuid+"&sempid="+sempid+"&firstmid="+firstmid+"&secondmid="+secondmid;
		  $.ajax({
	   type:"POST",
	    url:"InterChangeMOMachinestoEmp",
	    async: false,
	    data: dataString,
	    success: function(data){
	    $('.content-wrapper').html(data);
	}
	});
	}
	}
	
	function assignemptonewmachine()
	{
		$.ajax({url:"assignemptonewmachine.jsp", async: false, success: function(result){
			$("#insidestockitemlist").html(result);
			}});
	}
	
	function updateallotedmachinedetails()
	{
	  let fmkuid=$('#fhiddenmkuid').val();
	  let fempid=$('#fmoempid').val();
	 // let smkuid=$('#shiddenmkuid').val();
	  //let sempid=$('#smoempid').val();
	  
	 let firstmid=$('#fhiddenmid').val();
	// let secondmid=$('#shiddenmid').val();
	  
	  let fmachineid=$('#fmachineid').val();
	  let secondmid=$('#machineid').val();
	  
	  if(fempid === 'null' || fempid === '' || fempid === null || fmkuid=== 'null' || fmkuid === '' || fmkuid === null)
		  {
		  alert("Select the employee first");
		  $('#fmoempid').addClass('green-border');
		  return false;
		  }
	 /* else if(sempid === 'null' || sempid === '' || sempid === null || smkuid === 'null' || smkuid === '' || smkuid === null)
	  {
	  alert("Select the employee first");
	  $('#fmoempid').removeClass('green-border');
	  $('#smoempid').addClass('green-border');
	  return false;
	  }*/
	  
	  else if(secondmid === 'null' || secondmid === '' || secondmid === null)
	  {
	  alert("Select free machine from the free machine list");
	  $('#machineid').addClass('green-border');
	  return false;
	  }
	  
	  else if(firstmid === 'null' || firstmid === '' || firstmid === null)
	  {
	  alert("Refresh the page and try again");
	  $('#machineid').removeClass('green-border');
	  return false;
	  }
	  
	  /*else if(fempid == sempid)
			{
			alert("Watch out! Same employees");
			$('#fmoempid').addClass('green-border');
			$('#smoempid').addClass('green-border');
			return false;
			}*/
	  else{
		$('#fmoempid').removeClass('green-border');
		//$('#smoempid').removeClass('green-border');
		$('#machineid').removeClass('green-border');

		   var dataString="fmkuid="+fmkuid+"&fempid="+fempid+"&firstmid="+firstmid+"&secondmid="+secondmid;
		  $.ajax({
	   type:"POST",
	    url:"UpdateAllotedMoEmpMachine",
	    async: false,
	    data: dataString,
	    success: function(data){
	    $('.content-wrapper').html(data);
	}
	});
	}
	}
	
	
	
	$(document).ready(function(){
		
		$(".viewmoempstockdetails").click(function(event){
			 event.preventDefault();
		var valueofgetstr=$('#sakgemplist').val(); 
		var udatevalue=$('#udatevalue').val();
		$.ajax({
			url:"moempsalfix.jsp",
			type:"post",
			data:"valueofgetstr="+valueofgetstr+"&udatevalue="+udatevalue,
			async: true,
			success:function(data){
			$(".content-wrapper").html(data);
			}
			});
			});
	});
	
	function datewisetotkgproduc()
	{
		$.ajax({url:"datewisetotalkgproduction.jsp", async: false, success: function(result){
			$("#insidestockitemlist").html(result);
			}});
	}
	
	function sumoftotalkgproduction()
	{
	$(document).ready(function() {
		    let startdate=$('#datereport1').val();
		    let enddate=$('#datereport2').val();
		   
		    if(startdate==='null' || startdate===''||startdate===null)
			  {
			  alert("Choose proper date");
			  $('#datereport1').addClass('green-border');
			  $("#datereport1").fadeIn("slow");
			return false;
			  }
		    else if(enddate==='null' || enddate===''||enddate===null)
			  {
			  alert("Choose proper date");
			  $('#datereport2').addClass('green-border');
			  $("#datereport2   ").fadeIn("slow");
			return false;
			  }
		    
		    else
		    	{
		    	  $('#datereport1').removeClass('green-border');
		    	  $('#datereport2').removeClass('green-border');
		    	 
		    $.ajax({
		    	url:"datewisetotalkgproduction.jsp?startdate="+startdate+"&enddate="+enddate, 
		    	type:"post",
		    	data:"startdate="+startdate+"&enddate="+enddate, 
		    	async: false, 
		    	success: function(data){
		    	$(".content-wrapper").html(data);
		    	}});
		    	}
	});
	}