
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
	  $("#success-alert").fadeTo(500, 1).delay(10000).slideUp(1000, function() {
	    $(this).remove();
	  });
	});


$(document).ready(function() {
	  $("#warning-alert").fadeTo(500, 1).delay(10000).slideUp(1000, function() {
	    $(this).remove();
	  });
	});

/*$(document).ready(function() {
	  // $("#success-alert").hide();
	  // $("#myWish").click(function showAlert() {
	    $("#info-alert").fadeTo(2000, 500).slideUp(500, function() {
	      $("#info-alert").slideUp(7000);
	   // });
	  });
	});*/
$(document).ready(function() {
	  $("#info-alert").fadeTo(500, 1).delay(10000).slideUp(1000, function() {
	    $(this).remove();
	  });
	});



$(document).ready(function() {
	  $("#danger-alert").fadeTo(500, 1).delay(10000).slideUp(1000, function() {
	    $(this).remove();
	  });
	});
var appCtx = "<%= request.getContextPath() %>";
// department page

 
	  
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




    
    $("#academicyear").click(function(e){
        e.preventDefault(); // Prevent default link behavior
        e.stopPropagation();

        $.ajax({
            url: "JSPFileHandler", // Target the new dispatcher servlet
            type: "GET", // Use GET for simply loading the page
            data: { page: "academicyear" }, // Tell the servlet which page to load
            success: function(result){
            	//initializeStatusFieldBehavior();
                $(".content-wrapper").html(result);
                
            },
            error: function(xhr, status, error) {
                console.error("AJAX Error loading academicyear:", status, error, xhr.responseText);
                alert("Error loading Academic Year content.");
            }
        });
    });

//status edit part start
function initializeStatusFieldBehavior() {
    var $statusDisplay = $('#statusField');
    var $statusDropdown = $('#selectStatusDropdown');
    var $originalStatusValue = $('#originalStatusValue');

    // IMPORTANT: Check if the elements exist before trying to bind events
    if ($statusDisplay.length === 0 || $statusDropdown.length === 0) {
        console.warn("initializeStatusFieldBehavior: Required elements (#statusField or #selectStatusDropdown) not found. Skipping binding.");
        return; // Exit if elements are missing
    }

    // Console log to confirm this function is called and finds the element
    console.log("initializeStatusFieldBehavior: Binding events for #statusField.");

    // Store the initial status text. This will be the value from the input field
    // when this function is called.
    var currentDisplayStatusText = $statusDisplay.val();

    // --- Click to Edit ---
    // Use .off().on() to ensure handlers are not duplicated if called multiple times
    $statusDisplay.off('click').on('click', function() {
        console.log("statusField clicked! Attempting to switch to dropdown.");
        $(this).hide();
        $statusDropdown.show();
        $statusDropdown.val(currentDisplayStatusText); // Set dropdown to current display value
        $statusDropdown.focus();
    });

    // --- Lose Focus (Blur) Event on Dropdown ---
    $statusDropdown.off('blur').on('blur', function() {
        console.log("Dropdown lost focus. Selected:", $(this).val());
        var selectedValue = $(this).val();
        if (selectedValue === "" || selectedValue === currentDisplayStatusText) {
            console.log("Blur: Reverting to original display.");
            $statusDropdown.hide();
            $statusDisplay.show();
        }
    });

    // --- Change Event on Dropdown (User Made a Selection) ---
    $statusDropdown.off('change').on('change', function() {
        console.log("Dropdown value changed!");
        var newSelectedValue = $(this).val();
        if (newSelectedValue !== "") {
            $statusDisplay.val(newSelectedValue);
            currentDisplayStatusText = newSelectedValue;
            console.log("New status selected:", newSelectedValue);
        } else {
            // If they selected "Select Any One" after having a value, revert to original
            $statusDisplay.val($originalStatusValue.val());
            currentDisplayStatusText = $originalStatusValue.val();
            console.log("Selected 'Select Any One', reverting to original:", currentDisplayStatusText);
        }
        $statusDropdown.hide();
        $statusDisplay.show();
    });

    // Optional: Reset on ESC key for convenience.
    // Attach this to document, and use a namespace for 'off' to avoid removing other keydown handlers
    $(document).off('keydown.statusField').on('keydown.statusField', function(e) {
        if (e.key === "Escape" && $statusDropdown.is(':visible')) {
            console.log("Escape key pressed. Reverting status.");
            $statusDropdown.val(currentDisplayStatusText); // Revert dropdown value
            $statusDropdown.hide();
            $statusDisplay.show();
            e.preventDefault(); // Prevent default browser action for Esc
        }
    });
}





//status edit parts ends here

function updateacademicyear(value){
    /*$(document).on("click", ".updateacayear", function(e){
        e.preventDefault();
        e.stopPropagation();*/

        var depid = value;
        console.log("Clicked updateacayear button. ID:", depid);

        $.ajax({
            url: "UpdateAcademicFileHandler", // This targets your servlet
            type: "POST",
            data: {
                page: "updateAcademicYearModalContent", // This tells the servlet which content you need
                upacaid: depid        // This passes the ID of the academic year to update
            },
            success: function(data){
                // This injects the HTML fragment returned by JSPFileHandler into your modal's body
                $("#updatedeptmodalbodycontent").html(data);
                initializeStatusFieldBehavior();
                $('#updateacademicyear-modal').modal('show'); // Then shows the modal
            },
            error: function(xhr, status, error) {
                console.error("AJAX Error:", error);
                alert("Could not load form.");
            }
        });
   // });
}
    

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


/*// department update
$(document).ready(function(){
	
	$(".updateacayear").click(function(){
			  
	 $("#updatedept-modal").modal("show") 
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
});*/

// academic year update details
//TODO here
function updatedepart()
{
	var contextPath = "${pageContext.request.contextPath}";
	let acaid=$("#udepid").val(); 
	let abbre1 = $("#uabbre").val();
	let sta1=$("#statusField").val();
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
		        async: true,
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
/*$(document).ready(function(){
	  $("#villageortown").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "villagename.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});*/

$("#villageortown").click(function(e){
    e.preventDefault(); // Prevent default link behavior
    e.stopPropagation();

    $.ajax({
        url: "JSPFileHandler", // Target the new dispatcher servlet
        type: "GET", // Use GET for simply loading the page
        data: { page: "villagename" }, // Tell the servlet which page to load
        success: function(result){
        	//initializeStatusFieldBehavior();
            $(".content-wrapper").html(result);
            
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error loading village or town page:", status, error, xhr.responseText);
            alert("Error loading village or town content.");
        }
    });
});

function addvillageortown()
{
	
	let villagename=$('#villagenamevalue').val();
	let areatype=$('#areatype').val();
	let description=$('#description').val();
	if(villagename==='null' || villagename===''||villagename===null || villagename===0)
	  {
	  alert("Enter proper village name and town name");
	  $('#villagenamevalue').addClass('green-border');
		$("#villagenamevalue").fadeIn("slow");
		return false;
	  }
	else if(areatype==='null' || areatype===''||areatype===null)
	{
	 alert("Select proper Area Type");
	  $('#villagenamevalue').removeClass('green-border');
	  $('#areatype').addClass('green-border');
		$("#description").fadeIn("slow");
		return false;
	}
	
	else if(description==='null' || description===''||description===null)
		{
		 alert("Enter proper description");
		  $('#villagenamevalue').removeClass('green-border');
		  $('#areatype').removeClass('green-border');
		  $('#description').addClass('green-border');
			$("#description").fadeIn("slow");
			return false;
		}
	
	else
		{
		$('#villagenamevalue').removeClass('green-border');
		$('#areatype').removeClass('green-border');
		  $('#description').removeClass('green-border');
		   var dataString="villagename="+villagename+"&areatype="+areatype+"&description="+description;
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
/*$(document).ready(function(){
	
	$(".updatevillagetown").click(function(){
			  
	 $("#updatedept-modal").modal("show") 
		 var villageid=$(this).attr('id'); 
		 console.log("the id value is "+villageid);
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
});*/

function updatevillageortown(value){
    /*$(document).on("click", ".updateacayear", function(e){
        e.preventDefault();
        e.stopPropagation();*/

        var depid = value;
        console.log("Clicked update village button. ID:", depid);

        $.ajax({
            url: "UpdateAcademicFileHandler", // This targets your servlet
            type: "POST",
            data: {
                page: "updateVillageTownModalContent", // This tells the servlet which content you need
                upacaid: depid        // This passes the ID of the academic year to update
            },
            success: function(data){
                // This injects the HTML fragment returned by JSPFileHandler into your modal's body
                $("#updatedeptmodalbodycontent").html(data);
                initializeStatusFieldBehavior();
                $('#updatevillageortown-modal').modal('show'); // Then shows the modal
            },
            error: function(xhr, status, error) {
                console.error("AJAX Error:", error);
                alert("Could not load form.");
            }
        });
   // });
}

function updatevillagename()
{
	let villid=$("#udepid").val(); 
	let villagename = $("#uabbre").val();
	let areatype=$("#uareatype").val();
	let sta1=$("#statusField").val();
	let description1=$("#udescription").val();
	

	
		if(villagename === 'null' || villagename === '' || villagename === null || villagename===0)
			{
			$('#uabbre').addClass('green-border');
			alert("Enter proper village name");
			}
		else if(areatype === 'null' || areatype === '' || areatype === null || areatype===0)
		{
		$('#uabbre').removeClass('green-border');
		
		$('#uareatype').addClass('green-border');
		  alert("Enter valid area type");
	}
		else if(description1 === 'null' || description1 === '' || description1 === null || description1===0)
		{
		$('#uabbre').removeClass('green-border');
		$('#uselectstatus').removeClass('green-border');
		$('#uareatype').removeClass('green-border');
		$('#udescription').addClass('green-border');
		  alert("Enter valid description");
	}
		
		else if(sta1 === 'null' || sta1 === '' || sta1 === null || sta1===0)
		{
		$('#uabbre').removeClass('green-border');
		$('#uareatype').removeClass('green-border');
		$('#udescription').removeClass('green-border');
		$('#statusField').addClass('green-border');
		
		  alert("Select Proper Status");
	}
			
		else if(villid === 'null' || villid === '' || villid === null)
		{
			$('#uabbre').removeClass('green-border');
			$('#uareatype').removeClass('green-border');
			$('#statusField').removeClass('green-border');
			$('#udescription').removeClass('green-border');
		  alert("Refresh the page and try again");
	}
		else{
			
			  dataString1="villid="+villid+"&areatype="+areatype+"&villagename="+villagename+"&description="+description1+"&depstatus="+sta1;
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

/*$(document).ready(function(){
	  $("#staffcategory").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "staffcategory.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});*/


$("#staffcategory").click(function(e){
    e.preventDefault(); // Prevent default link behavior
    e.stopPropagation();

    $.ajax({
        url: "JSPFileHandler", // Target the new dispatcher servlet
        type: "GET", // Use GET for simply loading the page
        data: { page: "staffcategory" }, // Tell the servlet which page to load
        success: function(result){
        	//initializeStatusFieldBehavior();
            $(".content-wrapper").html(result);
            
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error loading staff category page:", status, error, xhr.responseText);
            alert("Error loading staff category content.");
        }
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



/*//VILLAGE UPDATE
$(document).ready(function(){
	
	$(".updatestaffcategory").click(function(){
			  
	 $("#updatedept-modal").modal("show") 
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
});*/

function openupdatestaffcategory(value){
    /*$(document).on("click", ".updateacayear", function(e){
        e.preventDefault();
        e.stopPropagation();*/

        var depid = value;
        console.log("Clicked update village button. ID:", depid);

        $.ajax({
            url: "UpdateAcademicFileHandler", // This targets your servlet
            type: "POST",
            data: {
                page: "updatestaffcategorymodelcontent", // This tells the servlet which content you need
                upacaid: depid        // This passes the ID of the academic year to update
            },
            success: function(data){
                // This injects the HTML fragment returned by JSPFileHandler into your modal's body
                $("#contentupdatebody").html(data);
                initializeStatusFieldBehavior();
                $('#contentupdate-modal').modal('show'); // Then shows the modal
            },
            error: function(xhr, status, error) {
                console.error("AJAX Error:", error);
                alert("Could not load form.");
            }
        });
   // });
}


function updatestaffcategory()
{
	let stcatid=$("#hiddenid").val(); 
	let staffcategory = $("#ustcatname").val();
	let sta1=$("#statusField").val();
	let description1=$("#udescription").val();
	

	
		if(staffcategory === 'null' || staffcategory === '' || staffcategory === null || staffcategory===0)
			{
			$('#ustcatname').addClass('green-border');
			alert("Enter proper Staff Category");
			}
		
		else if(description1 === 'null' || description1 === '' || description1 === null || description1===0)
		{
		$('#ustcatname').removeClass('green-border');
		$('#statusField').removeClass('green-border');
		$('#udescription').addClass('green-border');
		 alert("Enter valid description");
	}
		
		else if(sta1 === 'null' || sta1 === '' || sta1 === null || sta1===0)
		{
		$('#ustcatname').removeClass('green-border');
		$('#udescription').removeClass('green-border');
		$('#statusField').addClass('green-border');
		
		  alert("Select Proper Status");
	}
			
		else if(stcatid === 'null' || stcatid === '' || stcatid === null)
		{
			$('#ustcatname').removeClass('green-border');
			$('#statusField').removeClass('green-border');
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

//staff Basic Details
/*$(document).ready(function(){
	  $("#staffbasicdetails").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    
  $.ajax({url: "staffbasicdetails.jsp", 
  	
  	success: function(result){
    $(".content-wrapper").html(result);
  }   
  });
});
});*/

$("#staffbasicdetails").click(function(e){
    e.preventDefault(); // Prevent default link behavior
    e.stopPropagation();

    $.ajax({
        url: "JSPFileHandler", // Target the new dispatcher servlet
        type: "GET", // Use GET for simply loading the page
        data: { page: "staffbasicdetails" }, // Tell the servlet which page to load
        success: function(result){
        	//initializeStatusFieldBehavior();
            $(".content-wrapper").html(result);
            
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error loading staff basic details page:", status, error, xhr.responseText);
            alert("Error loading staff basic details page content.");
        }
    });
});

//staff code and increase value
function getstaffcode()
{
		$(document).ready(function() {
		$('#gstaffcode, .gstaffcode').find('input').remove();
		$('#gstaffcode, .gstaffcode').find('label').remove();
		$('.gstaffcode').remove();
		let staffcatidg=$('#staffcate').val();
		$.ajax({
						method:'POST',
			            url: "GetStaffCIncr",
			            data:{staffcatidg:staffcatidg},
			              dataType: 'json',
			              success : function(json) {
			 	          var info1=json.data;
			 	         $.each(info1, function(index, element) {
				           $('#staffcate').after('<div class="form-group p-0 gstaffcode"><label for="gstaffcode">STAFF CODE</label><input class="form-control p-0" type="text" id="gstaffcode" name="gstaffcode"style="color:red;font-weight: bold;font-size:25px;" value="'+element.staffcodevalue+'" readonly/></div>');
				          });
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        	   $('#staffcate').after('<input type="text" disabled="disabled" value="No Value"/>');
				 	       }
			          });
			});
}

function maristachange()
{
		$(document).ready(function() {
		
			$("#spousename").val('');
		let maritsta=$('#maritsta').val();
		
		if(maritsta==='married')
			{
			
				        $("#spousename").val('').prop('readonly', false); // Update the input value with the server's response
				 
			}
						
		else if((maritsta==='unmarried'))
		{
			$("#spousename").val('Not Applicable').prop('readonly', true);
			}
		else
			{
			
			$("#spousename").val('').prop('readonly', true);
			}
		});
		}

function staffimageadd()
{
	$(document).ready(function(){
		 		 
	var fd = new FormData();  
	let filesize=($("#staffphotoattachmentfile")[0].files[0].size / 1024);
	if(filesize<90)
	{
	fd.append('file', $('#staffphotoattachmentfile')[0].files[0] );
	}
	else
		{
		alert("Image File maximum size must be 90 kb");
		$("#staffphotoattachmentfile").val("");
		return false;
		}
	});
	}

function addempdetails()
{
	var fd = new FormData();  
	fd.append('file', $('#staffphotoattachmentfile')[0].files[0]);
	
	let staffcate=$('#staffcate').val();
	let staffcode=$('#gstaffcode').val();
	let staferrorvalue='ERROR';
	 
	let staffname=$('#staffname').val();
	let edate=$('#edate').val();
	
	let gender=$('#gender').val();
	let fathername=$('#fathername').val();
	let mothername=$('#mothername').val();
	let maritsta=$('#maritsta').val();
	let spousename=$('#spousename').val();
	let blood=$('#blood').val();
	let bloodvalue=encodeURIComponent(blood);
	let empmob=$('#empmob').val();
	let empmoba=$('#empmoba').val();
	let commadd=$('#commadd').val();
	let permaadd=$('#permaadd').val();
	let village=$('#getvillage').val();
	let dateofjoin=$('#dateofjoin').val();
	let aatharno=$('#aatharno').val();
	let pan=$('#pan').val();
	let status="active";
	
	if ($('#staffphotoattachmentfile').get(0).files.length === 0) {
		alert("Attach concern staff photo below 90 KB");
		$('#staffphotoattachmentfile').addClass('green-border');
		return false;
	}
	
	else if(staffcate==='null' || staffcate===''||staffcate===null || staffcate===0)
	  {
	  alert("Select proper Staff Category");
	  $('#staffcate').addClass('green-border');
		return false;
	  }
    else if(staffcode==='null' || staffcode===''||staffcode===null || staffcode===0 || staffcode.startsWith(staferrorvalue))
	  {
	  alert("Refresh the page and try again");
	  $('#staffcode').addClass('green-border');
      $('#staffcate').removeClass('green-border');
		return false;
	  }
    else if(staffname==='null' || staffname===''||staffname===null || staffname===0)
	  {
	  alert("Enter proper Staff name");
	  $('#staffname').addClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }
    else if(edate==='null' || edate===''||edate===null || edate===0)
	  {
	  alert("Enter proper Staff date of birth");
	  $('#edate').addClass('green-border');
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }
    else if(gender==='null' || gender===''||gender===null || gender===0)
	  {
	  alert("Select proper gender");
	  $('#gender').addClass('green-border');
	  $('#edate').removeClass('green-border');
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }
    else if(fathername==='null' || fathername===''||fathername===null || fathername===0)
	  {
	  alert("Enter proper father name");
	  $('#fathername').addClass('green-border');
	  $('#gender').removeClass('green-border');
	  $('#edate').removeClass('green-border');
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }
    else if(mothername==='null' || mothername===''||mothername===null || mothername===0)
	  {
	  alert("Enter proper mother name");
	  $('#mothername').addClass('green-border');
	  $('#fathername').removeClass('green-border');
	  $('#gender').removeClass('green-border');
	  $('#edate').removeClass('green-border');
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }
    else if(empmob==='null' || empmob===''||empmob===null || empmob===0)
	  {
	  alert("Enter proper staff mobile no");
	  $('#empmob').addClass('green-border');
	  $('#blood').removeClass('green-border');
	  $('#spousename').removeClass('green-border');
	  $('#maritsta').removeClass('green-border');
	  $('#mothername').removeClass('green-border');
	  $('#fathername').removeClass('green-border');
	  $('#gender').removeClass('green-border');
	  $('#edate').removeClass('green-border');
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }
    else if(empmoba==='null' || empmoba===''||empmoba===null || empmoba===0)
	  {
	  alert("Enter proper staff alternate mobile no");
	  $('#empmoba').addClass('green-border');
	  $('#empmob').removeClass('green-border');
	  $('#blood').removeClass('green-border');
	  $('#spousename').removeClass('green-border');
	  $('#maritsta').removeClass('green-border');
	  $('#mothername').removeClass('green-border');
	  $('#fathername').removeClass('green-border');
	  $('#gender').removeClass('green-border');
	  $('#edate').removeClass('green-border');
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }

  else if(commadd==='null' || commadd===''||commadd===null || commadd===0)
	  {
	  alert("Enter proper staff communication address");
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }

  else if(permaadd==='null' || permaadd===''||permaadd===null || permaadd===0)
	  {
	  alert("Enter proper staff permanent address");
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }

  else if(village==='null' || village===''||village===null || village===0)
	  {
	  alert("Enter proper staff area");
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }
  else if(dateofjoin==='null' || dateofjoin===''||dateofjoin===null || dateofjoin===0)
	  {
	  alert("Enter proper staff dateof joining");
	  $('#dateofjoin').addClass('green-border');
	  $('#getvillage').removeClass('green-border');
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }

  else if(aatharno==='null' || aatharno===''||aatharno===null || aatharno===0)
	  {
	  alert("Enter proper staff aathaar no");
	  $('#aatharno').addClass('green-border');
	  $('#dateofjoin').removeClass('green-border');
	  $('#getvillage').removeClass('green-border');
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }

  else if(pan==='null' || pan===''||pan===null || pan===0)
	  {
	  alert("Enter proper staff PAN no");
	  $('#pan').addClass('green-border');
	  $('#aatharno').removeClass('green-border');
	  $('#dateofjoin').removeClass('green-border');
	  $('#getvillage').removeClass('green-border');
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
		return false;
	  }
	
	
  else{	
	  $('#pan').removeClass('green-border');
	  $('#aatharno').removeClass('green-border');
	  $('#dateofjoin').removeClass('green-border');
	  $('#getvillage').removeClass('green-border');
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
	  $('#staffname').removeClass('green-border');
	  $('#staffcode').removeClass('green-border');
	  $('#staffcate').removeClass('green-border');
	  
	  
         $.ajax({
                      url:'AddStaffBasicDetails?staffcate='+staffcate+"&staffcode="+staffcode+"&staffname="+staffname+"&edate="+edate+
                  	    "&gender="+gender+"&fathername="+fathername+"&mothername="+mothername+
                	    "&maritsta="+maritsta+"&spousename="+spousename+"&blood="+bloodvalue+ 
                	    "&empmob="+empmob+"&empmoba="+empmoba+"&commadd="+commadd+ 
                	    "&permaadd="+permaadd+"&village="+village+"&dateofjoin="+dateofjoin+ 
                	    "&aatharno="+aatharno+"&pan="+pan+"&status="+status,
                	    data: fd,
                      type: "post",
                      processData: false,
                  	contentType: false,
                      
                      success: function(data){
                     $(".content-wrapper").html(data);	
                     $(window).scrollTop(0);
                      	}
});
  }

}


/*//update staff form
$(document).ready(function(){
	
	$(".editstaffform").click(function(){
	var empid=$(this).attr('id'); 
	
	let status="active";
	$.ajax({
	url:"staffbasicdetails.jsp",
	data:"staffidvalue="+empid+"&status="+status,
	type:"post",	
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}

	});
	});
});*/

function openupdatestaffstaffpersonal(value){
   
        var depid = value;
        console.log("Clicked update village button. ID:", depid);

        $.ajax({
            url: "UpdateAcademicFileHandler", // This targets your servlet
            type: "POST",
            data: {
                page: "updatestaffpersonaldetailsmodelcontent", // This tells the servlet which content you need
                upacaid: depid        // This passes the ID of the academic year to update
            },
            success: function(data){
                // This injects the HTML fragment returned by JSPFileHandler into your modal's body
                $("#contentupdatebody").html(data);
                //initializeStatusFieldBehavior();
                //initializeVillageFieldBehavior();
                $('#contentupdate-modal').modal('show'); // Then shows the modal
            },
            error: function(xhr, status, error) {
                console.error("AJAX Error:", error);
                alert("Could not load form.");
            }
        });
 
}

function initializeVillageFieldBehavior(initialVillageId) {
    var $villageDisplay = $('#uvillageDisplay');
    var $villageDropdown = $('#selectVillageDropdown');
    var $villageIdHidden = $('#villageIdHidden');
    var $originalVillageName = $('#originalVillageName'); // This still gets its value from JSP via HTML
    var $loadingIndicator = $('#villageLoadingIndicator'); // Get loading indicator

    // IMPORTANT: Check if the elements exist before trying to bind events
    if ($villageDisplay.length === 0 || $villageDropdown.length === 0 || $villageIdHidden.length === 0) {
        console.warn("initializeVillageFieldBehavior: Required elements (#uvillageDisplay, #selectVillageDropdown, or #villageIdHidden) not found. Skipping binding.");
        return; // Exit if elements are missing
    }

    console.log("initializeVillageFieldBehavior: Binding events for #uvillageDisplay.");

    // Set the initial value of the hidden input using the passed argument.
    // This ensures the hidden field always has the correct ID from the backend initially.
    $villageIdHidden.val(initialVillageId);

    // --- Click to Edit ---
    // Use .off().on() to ensure handlers are not duplicated if called multiple times
    $villageDisplay.off('click').on('click', function() {
        console.log("uvillageDisplay clicked! Attempting to switch to dropdown.");

        $(this).hide(); // Hide the text input
        $villageDropdown.hide(); // Keep dropdown hidden during load
        $loadingIndicator.show(); // Show loading indicator

        // If the dropdown already has options (meaning it was loaded before), just show it.
        // Check for more than just the "Select Any One" option.
        if ($villageDropdown.find('option').length > 1) {
            console.log("Villages already loaded, showing dropdown directly.");
            $loadingIndicator.hide(); // Hide loading indicator if no AJAX call
            $villageDropdown.val($villageIdHidden.val()); // Ensure correct option is selected
            $villageDropdown.show();
            $villageDropdown.focus();
            return; // Exit function if already loaded
        }

        // Make AJAX call to fetch villages
        $.ajax({
            url: 'GetVillagesAjax', // URL to your new servlet
            method: 'GET',
            dataType: 'json', // Expect JSON response
            success: function(data) {
                console.log("Villages fetched successfully:", data);
                $loadingIndicator.hide(); // Hide loading indicator

                // Clear existing options, but keep "Select Any One" (re-add it for clarity)
                $villageDropdown.empty().append($('<option>', {
                    value: '',
                    text: 'Select Any One'
                }));

                // Populate dropdown with fetched villages
                $.each(data, function(i, village) {
                    $villageDropdown.append($('<option>', {
                        value: village.villid,
                        text: village.villagename
                    }));
                });

                // Set dropdown to the currently stored village ID in the hidden input
                $villageDropdown.val($villageIdHidden.val());

                $villageDropdown.show(); // Show the select dropdown
                $villageDropdown.focus(); // Focus the dropdown for immediate interaction
            },
            error: function(xhr, status, error) {
                console.error("AJAX error fetching villages:", status, error, xhr.responseText);
                $loadingIndicator.hide(); // Hide loading indicator
                // Display an error message to the user
                alert("Failed to load village list. Please try again later.");
                $villageDisplay.show(); // Revert to showing the display input
            }
        });
    });

    // --- Blur Event on Dropdown (User clicked outside without making a selection) ---
    $villageDropdown.off('blur').on('blur', function() {
        console.log("Village dropdown lost focus. Current dropdown value:", $(this).val());
        console.log("Hidden ID value on blur:", $villageIdHidden.val());

        const currentSelectedDropdownId = $(this).val();

        // If the dropdown is currently showing "Select Any One" OR
        // if the current dropdown value is different from the hidden input's value
        // (meaning user clicked away *after* changing but before `change` event fired),
        // we revert to the hidden input's value, and the original display name.
        if (currentSelectedDropdownId === "" || currentSelectedDropdownId !== $villageIdHidden.val()) {
            // Revert the visible display to the name corresponding to the hidden ID
            const hiddenId = $villageIdHidden.val();
            const hiddenName = $originalVillageName.val(); // Use original village name from JSP

            // Ensure the dropdown value also reverts visually if the user didn't make a valid selection
            $(this).val(hiddenId);

            // Set the display field to the original name associated with the initial ID
            // This ensures if they select "Select Any One" and blur, it reverts to the actual village name
            $villageDisplay.val(hiddenName);

            // Re-set the hidden ID to the initial ID if it was changed to empty by blur or partial change
            // This is crucial to ensure the correct ID is always submitted
            $villageIdHidden.val(initialVillageId); // Always revert to the initial ID if no valid selection was made.
            console.log("Blur: Reverted display to original:", hiddenName, "and hidden ID to:", initialVillageId);
        }

        $villageDropdown.hide();
        $villageDisplay.show();
    });

    // --- Change Event on Dropdown (User Made a Valid Selection) ---
    $villageDropdown.off('change').on('change', function() {
        console.log("Village dropdown value changed!");
        var newSelectedId = $(this).val(); // Get the selected value (which is the village ID)
        var newSelectedName = $(this).find('option:selected').text(); // Get the selected text (village name)

        if (newSelectedId !== "") {
            $villageDisplay.val(newSelectedName); // Update the display input with the new name
            $villageIdHidden.val(newSelectedId); // Update the hidden input with the new ID
            console.log("New village selected: ID=" + newSelectedId + ", Name=" + newSelectedName);
        } else {
            // If they selected "Select Any One", revert display and hidden ID to original
            $villageDisplay.val($originalVillageName.val()); // Display the original name
            $villageIdHidden.val(initialVillageId); // Reset hidden ID to the initial one
            console.log("Selected 'Select Any One', reverting display to original name and ID.");
        }
        $villageDropdown.hide(); // Hide the dropdown
        $villageDisplay.show(); // Show the display input
    });

    // Optional: Reset on ESC key for convenience.
    $(document).off('keydown.villageField').on('keydown.villageField', function(e) {
        if (e.key === "Escape" && $villageDropdown.is(':visible')) {
            console.log("Escape key pressed. Reverting village selection.");

            // Revert dropdown value to the ID currently stored in the hidden field (actual current value)
            $villageDropdown.val($villageIdHidden.val());

            // Also revert the displayed name to match the hidden ID's name
            $villageDisplay.val($originalVillageName.val());

            // Crucially, ensure the hidden ID itself goes back to the initial state
            $villageIdHidden.val(initialVillageId);

            $villageDropdown.hide();
            $villageDisplay.show();
            e.preventDefault(); // Prevent default browser action for Esc
        }
    });
}

// update the staff form
$(document).ready(function(){
	let uempid=$("#ustaffidval").val();

	$("#admitstaffupdateform").validate({
	rules:{
		
			uempname:{
			required:true,
			maxlength:49
		},
		udob:{
			required:true,
			
		},
		ugendervalue:{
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
						villid:
						{
							required:true
						},
						
						udoj:
							{
							required:true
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
			required:"Enter Proper Staff Name with initial",
			maxlength:"You crossed Maximum length"
		},
		
		ugendervalue:{
				required:"Select proper gender",
				},
			
				ufathername:{
				required:"Enter proper Staff's Father name",
				maxlength:"You crossed maximum length"
			},
			
			umothername:{
				required:"Enter Proper Staff's Mother name",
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
				required:"Select Proper staff's blood group",
				},
				umobno:{
					required:"Enter staff mobile no",
				   	maxlength:"You crossed maximum length",
					digits: "Enter numbers only"
					},
				
					ualmobno:{
					required:"Enter Staff alternate mobile no",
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
                      url:"UpdateStaffBasicDetails?uempidvalue="+uempid,
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
         
                     $(window).scrollTop(0);
	 }
});
	 }
});	
});	

//Staff delete
function deleteempdetails(id) {

    if (confirm("Are you sure, Do you want to delete?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteStaff",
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

/*//ADD EMPLOYEE BANK TYPE
$(document).ready(function(){
	  $("#staffbankinfo").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "staffbankdetails.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});*/

$("#staffbankinfo").click(function(e){
    e.preventDefault(); // Prevent default link behavior
    e.stopPropagation();

    $.ajax({
        url: "JSPFileHandler", // Target the new dispatcher servlet
        type: "GET", // Use GET for simply loading the page
        data: { page: "staffbankdetails" }, // Tell the servlet which page to load
        success: function(result){
        	//initializeStatusFieldBehavior();
            $(".content-wrapper").html(result);
            
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error loading staff basic details page:", status, error, xhr.responseText);
            alert("Error loading staff basic details page content.");
        }
    });
});

/*// add employee bank details
$(document).ready(function(){
	$(".addbankdetails").click(function(){
	var empid=$(this).attr('id'); 
	let status="active";
	$.ajax({
	url:"staffbankdetails.jsp?getvalueempid="+empid,
	type:"post",
	data:"getvalueempid="+empid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});*/

function updatestaffbankdetails(value){
	   
    var depid = value;
    console.log("Clicked add / update staff bank details button. ID:", depid);

    $.ajax({
        url: "UpdateAcademicFileHandler", // This targets your servlet
        type: "POST",
        data: {
            page: "updatestaffbankdetailsmodelcontent", // This tells the servlet which content you need
            upacaid: depid        // This passes the ID of the academic year to update
        },
        success: function(data){
            // This injects the HTML fragment returned by JSPFileHandler into your modal's body
            $("#contentupdatebody").html(data);
            //initializeStatusFieldBehavior();
            //initializeVillageFieldBehavior();
            $('#contentupdate-modal').modal('show'); // Then shows the modal
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error:", error);
            alert("Could not load form.");
        }
    });

}


function addbankdetails()
{
	let hiempidval=$(':hidden#hiddenid').val();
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
		        url:"UpdateStaffBankDetails",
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

/*$(document).ready(function(){
	  $("#classes").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "classesfile.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});*/
$("#classes").click(function(e){
    e.preventDefault(); // Prevent default link behavior
    e.stopPropagation();

    $.ajax({
        url: "JSPFileHandler", // Target the new dispatcher servlet
        type: "GET", // Use GET for simply loading the page
        data: { page: "classesfile" }, // Tell the servlet which page to load
        success: function(result){
        	//initializeStatusFieldBehavior();
            $(".content-wrapper").html(result);
            
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error loading classes page:", status, error, xhr.responseText);
            alert("Error loading classes page content.");
        }
    });
});

function addbaseclassfile()
{	
	let classnamefile=$('#baseclasnameget').val();
	
	if(classnamefile==='null' || classnamefile===''||classnamefile===null || classnamefile===0)
	  {
	  alert("Enter proper class name details");
	  $('#baseclasnameget').addClass('green-border');
		$("#baseclasnameget").fadeIn("slow");
		return false;
	  }
	
	else
		{
		$('#baseclasnameget').removeClass('green-border');
		 
		   var dataString="baseclassname="+classnamefile;
		  $.ajax({
	     type:"POST",
	      url:"AddBaseClasses",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}

/*$(document).ready(function(){
	
	$(".updatebaseclassname").click(function(){
			  
	 $("#updatedept-modal").modal("show") 
		 var bsaeclaid=$(this).attr('id'); 
	$.ajax({
	url:"classesfile.jsp",
	type:"post",
	data:"bsaeclaid="+bsaeclaid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});*/

function openupdatebaseclassdetails(value){
	   
    var depid = value;
    console.log("Clicked add / update staff bank details button. ID:", depid);

    $.ajax({
        url: "UpdateAcademicFileHandler", // This targets your servlet
        type: "POST",
        data: {
            page: "updatebaseclassmodelcontent", // This tells the servlet which content you need
            upacaid: depid        // This passes the ID of the academic year to update
        },
        success: function(data){
            // This injects the HTML fragment returned by JSPFileHandler into your modal's body
            $("#contentupdatebody").html(data);
            //initializeStatusFieldBehavior();
            //initializeVillageFieldBehavior();
            $('#contentupdate-modal').modal('show'); // Then shows the modal
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error:", error);
            alert("Could not load form.");
        }
    });

}

function updatebaseclasses()
{
	let baclaid=$("#hiddenid").val(); 
	let baseclassname = $("#utbaseclassname").val();
	
	if(baseclassname === 'null' || baseclassname === '' || baseclassname === null || baseclassname===0)
			{
			$('#utbaseclassname').addClass('green-border');
			alert("Enter proper base class name");
			}
		
				
		else if(baclaid === 'null' || baclaid === '' || baclaid === null)
		{
			
			$('#utbaseclassname').removeClass('green-border');
			
		  alert("Refresh the page and try again");
	}
		else{
			
			  dataString1="baclaid="+baclaid+"&baseclassname="+baseclassname;
			  $.ajax({
		       type:"POST",
		        url:"UpdateBaseClasses",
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

function baseclassnamedelete(id) {

    if (confirm("Are you sure, Do you want to delete?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteBaseClasses",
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

/*function assignclassincharge()
{
$.ajax({url: "assignstaffintoclass.jsp", async: false, success: function(result){
$("#setstaffwithclass").html(result);
}});

}*/

function assignclassincharge(){
    
    $.ajax({
        url: "JSPFileHandler", // Target the new dispatcher servlet
        type: "GET", // Use GET for simply loading the page
        data: { page: "assignstaffintoclass" }, // Tell the servlet which page to load
        success: function(result){
        	//initializeStatusFieldBehavior();
            $("#setstaffwithclass").html(result);
            
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error loading classes page:", status, error, xhr.responseText);
            alert("Error loading classes page content.");
        }
    });

}
function quckentryempphoto(idvalue) {
    let empidvalue = idvalue;
    const imageDeliveryUrlBase = contextPath + "/ImageDelivery?file=";

    $('.empohoto-container').remove(); 
    $('#empohoto').remove();
    $('.empohoto').remove();    

    if (empidvalue === 'null' || empidvalue === '' || empidvalue === null || empidvalue === 0) {
        $('#assignstaffintoclass').addClass('green-border');
        alert("Select proper staff");
    } else {
        $('#assignstaffintoclass').removeClass('green-border');

        $.ajax({
            method: "GET",
            url: "IDBasedStaffDetails", // Your backend to get the image file name
            data: { empidvalue: empidvalue },
            dataType: 'json',
            success: function(json) {
                var info1 = json.data;

                if (!info1 || info1.length === 0) {
                    $('#photoget').after('<div class="form-group p-0 empohoto-container"><p>No photo records found.</p></div>');
                } else {
                    $.each(info1, function(index, element) {
                        var finalFileValue = element.qeukgempphoto;
                        var newImageUrl = imageDeliveryUrlBase + finalFileValue;

                        // Create and append new image
                        var imgTag = $('<img>', {
                            id: 'staffidvaluephoto',
                            src: newImageUrl,
                            class: 'empohoto',
                            alt: 'Staff Photo',
                            style: 'max-width: 150px; border-radius: 5px;max-height:150px;'
                        });
                        $('#photoget').after(imgTag);
                    });
                }
            },
            error: function(xhr, status, error) {
                console.error("AJAX error fetching staff photo:", status, error);
                console.log("Response text:", xhr.responseText);
                $('#photoget').after('<div class="form-group p-0 empohoto-container"><p style="color: red;">Error loading photo.</p></div>');
            }
        });
    }
}

function assignstaffintoclass()
{	
	let baseclassid=$('#nonassclassname').val();
	let staffid=$('#asstaffname').val();
	if(baseclassid==='null' || baseclassid===''||baseclassid===null || baseclassid===0)
	  {
	  alert("Select proper class");
	  $('#nonassclassname').addClass('green-border');
		$("#nonassclassname").fadeIn("slow");
		return false;
	  }
	else if(staffid==='null' || staffid===''||staffid===null || staffid===0)
		{
		alert("Select concern Staff");
		$('#nonassclassname').removeClass('green-border');
		  $('#asstaffname').addClass('green-border');
			$("#asstaffname").fadeIn("slow");
			return false;
		}
	else
		{
		$('#nonassclassname').removeClass('green-border');
		$('#asstaffname').removeClass('green-border');
		
		   var dataString="baseclassid="+baseclassid+"&staffid="+staffid;
		  $.ajax({
	     type:"POST",
	      url:"AddAssignClastoStaff",
	      async: false,
	      data: dataString,
	      success: function(data){
	      $('.content-wrapper').html(data);
	 }
	});
		
		}
}
