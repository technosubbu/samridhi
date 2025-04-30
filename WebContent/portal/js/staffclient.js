/*https://stackoverflow.com/questions/4684722/show-loading-image-while-ajax-is-performed
 * 
 * https://www.youtube.com/watch?v=9s733mQqxgE
*/





$(document).ready(function(){
   setInterval('updateClock()', 1000);
});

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

//data table query
$(document).ready(function(){
	var table=$('#dataTable').DataTable();
	});

//Check all Checkboxes
$("#checkall").click(function(){
    $('input:checkbox').not(this).prop('checked', this.checked);
});

//status colour change

$("td span:contains('inactive')").each(function () {
    $(this).html($(this).html().replace("inactive", "<span class='badge bg-danger badge-pill'>inactive</span>"));
	});

$("td span:not(:contains('inactive'))").each(function () {
    $(this).html($(this).html().replace("active", "<span class='badge badge-success badge-pill'>active</span>"));
	});

$("td span:contains('current')").each(function () {
    $(this).html($(this).html().replace("current", "<span class='badge badge-success badge-pill'>current</span>"));
	});

$("td span:contains('old')").each(function () {
    $(this).html($(this).html().replace("old", "<span class='badge badge-warning badge-pill'>old</span>"));
	});


$("td span:contains('previous')").each(function () {
    $(this).html($(this).html().replace("previous", "<span class='badge badge-info badge-pill'>previous</span>"));
	});

$("td span:contains('break')").each(function () {
    $(this).html($(this).html().replace("break", "<span class='badge badge-info badge-pill'>break</span>"));
	});

var res={
		loader: $('<div />',{ class:'loadingimage'}),
		container:$('.loadingimage')
}
//for alert box
$(document).ready(function() {
	  //$("#success-alert").hide();
	  //$("#myWish").click(function showAlert() {
	    $("#success-alert").fadeTo(2000, 500).slideUp(500, function() {
	      $("#success-alert").slideUp(5000);
	   // });
	  });
	});

$(document).ready(function() {
	  //$("#success-alert").hide();
	  //$("#myWish").click(function showAlert() {
	    $("#warning-alert").fadeTo(2000, 500).slideUp(500, function() {
	      $("#warning-alert").slideUp(5000);
	   // });
	  });
	});

$(document).ready(function() {
	  //$("#success-alert").hide();
	  //$("#myWish").click(function showAlert() {
	    $("#info-alert").fadeTo(2000, 500).slideUp(500, function() {
	      $("#info-alert").slideUp(5000);
	   // });
	  });
	});

$(document).ready(function() {
	  //$("#success-alert").hide();
	  //$("#myWish").click(function showAlert() {
	    $("#danger-alert").fadeTo(2000, 500).slideUp(500, function() {
	      $("#danger-alert").slideUp(5000);
	   // });
	  });
	});
//Active class page display
$(document).ready(function(){
	  $("#staffclassespage").unbind("click").click(function(e){
		  e.preventDefault();
		  e.stopPropagation();
		  let activesessvalue=$("#activesessvalue");
		  let sessid=$('#sesid').val();
		  let textvalue=activesessvalue.text();
		  $.ajax({
			  url:'staffclassespage.jsp?acsesvalue='+sessid,
			  beforeSend: function(result){
				  res.container.append(res.loader);
			  },
			  	  	  
  	      success: function(result){
  	      $(".content-wrapper").html(result);
  	      res.container.find(res.loader).remove();
  }});
});
});

//Categorypage 
$(document).ready(function(){
	  $("#staffcatepage").unbind("click").click(function(e){
		  e.preventDefault();
		  e.stopPropagation();
		  $.ajax({
			  url:'staffcategorypage.jsp',
			  beforeSend: function(result){
				  res.container.append(res.loader);
			  },
			  	  	  
	      success: function(result){
	      $(".content-wrapper").html(result);
	      res.container.find(res.loader).remove();
}});
});
});

//Regulation page
$(document).ready(function(){
	  $("#staffregupage").unbind("click").click(function(e){
		  e.preventDefault();
		  e.stopPropagation();
		  $.ajax({
			  url:'staffregulationpage.jsp',
			  beforeSend: function(result){
				  res.container.append(res.loader);
			  },
			  	  	  
	      success: function(result){
	      $(".content-wrapper").html(result);
	      res.container.find(res.loader).remove();
}});
});
});

//Subject Code Search
$(document).ready(function(){
	  $("#staffsubcodesearch").unbind("click").click(function(e){
		  e.preventDefault();
		  e.stopPropagation();
		  $.ajax({
			  url:'staffsubcodesearch.jsp',
			  beforeSend: function(result){
				  res.container.append(res.loader);
			  },
		success: function(result){
	      $(".content-wrapper").html(result);
	      res.container.find(res.loader).remove();
}});
});
});

//subject code search value
function getsubvalues(subcod)
{
		$(document).ready(function() 
			{
			$('#codevalue').remove();
		$('#subname').find('input').remove();
		$('#subname, .subname').find('label').remove();
		$("input[name='subname']").remove();
		
		$('#shortform').find('input').remove();
		$('#shortform, .shortform').find('label').remove();
		$("input[name='shortform']").remove();
		
		$('#elective').find('input').remove();
		$('#elective, .elective').find('label').remove();
		$("input[name='elective']").remove();
		
		$('#status').find('input').remove();
		$('#status, .status').find('label').remove();
		$("input[name='status']").remove();
		let subcode=subcod;
		$.ajax({
						method:'POST',
			            url: "SubjectCodeDetails",
			            data:{subcode:subcode},
			              dataType: 'json',
			              beforeSend: function(result){
							  res.container.append(res.loader);
						  },
			              success : function(json) {
			 	          var info1=json.data;
			 	         $.each(info1, function(index, element) {
			 	           $('#subcode').after('<div class="form-group p-0 subname"><label for="subname">Subject Name</label><input class="form-control p-0" type="text" disabled="disabled" id="subname" name="subname" value="'+element.subname+'"/></div>'); 
				           $('#subname').after('<div class="form-group p-0 shortform"><label for="shortform">Short Form</label><input class="form-control p-0" type="text" disabled="disabled" id="shortform" name="shortform" value="'+element.shortform+'"/></div>');
				           $('#shortform').after('<div class="form-group p-0 elective"><label for="elective">Elective</label><input type="text" class="form-control" id="elective" name="elective" disabled="disabled" value="'+element.elective+'"></div>');
				           $('#elective').after('<div class="form-group p-0 status"><label for="status">Status</label><input type="text" class="form-control" id="status" name="status" disabled="disabled" value="'+element.status+'"></div>');
				          });
			 	        res.container.find(res.loader).remove();
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        	   $('#subcode').after('<input type="text" id="codevalue" disabled="disabled" value="Not Found"/>');
				 	       }
			          });
			});

}

//add subject Names
function addsubjectname()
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
	 var subcate=$("#subcate").val();
	   var sregu=$("#sregu").val();
	   var subjectcode=$('#subjectcode').val();
	   var subname=$("#subname").val();
	   var subshortform=$("#subshortform").val();
	   var elect=$("#elect").val();
	   var sta=$("#selectstatus").val();
	   var dataString="subcat="+subcate+"&regu="+sregu+"&subjectcode="+subjectcode+"&subname="+subname+"&shortform="+subshortform+"&elective="+elect+"&status="+sta;
	  $.ajax({
       type:"POST",
        url:"StaffAddSubject",
        async: false,
        data: dataString,
        beforeSend: function(result){
			  res.container.append(res.loader);
		  },
        success: function(data){
        $('.content-wrapper').html(data);
        res.container.find(res.loader).remove();
   }
 });
}
});
return true;
 } 

//Staff Subject name list
$(document).ready(function(){
	  $("#staffsubname").unbind("click").click(function(e){
		  e.preventDefault();
		  e.stopPropagation();
		  $.ajax({
			  url:'staffsubjnamepage.jsp',
			  beforeSend: function(result){
				  res.container.append(res.loader);
			  },
		success: function(result){
	      $(".content-wrapper").html(result);
	   res.container.find(res.loader).remove();
}});
});
});

//add subject Names
function staffaddsubname()
{
var isFormValid = true;
$(document).ready(function() 
{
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
	   var subcate=$("#subcate").val();
	   var sregu=$("#sregu").val();
	   var subcode=$("#subcode").val();
	   var subname=$("#subname").val();
	   var subshortform=$("#subshortform").val();
	   var elect=$("#elect").val();
	   var sta=$("#selectstatus").val();
	   var dataString="subcat="+subcate+"&regu="+sregu+"&subjectcode="+subcode+"&subname="+subname+"&shortform="+subshortform+"&elective="+elect+"&status="+sta;
	   $.ajax({
       type:"POST",
        url:"StaffAddSubjectDetails",
        async: false,
        data: dataString,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
}
});
return true;
 } 

//update modal show subject name page
$(document).ready(function(){
	$(".editsubname").click(function(){
	/*$("#updatesubname-modal").modal("show")*/
	var subnameid=$(this).attr('id'); 
	$.ajax({
	url:"staffsubjnamepage.jsp",
	type:"post",
	data:"subnameid="+subnameid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//update subject name page
function updatesubname()
{
var dataString1;
var isFormValid1;
$(document).ready(function() {
$(".modal-body #updatesubnamebtn input,select").each(function(e){
	   var subnameid=$("#subnameid").val(); 
	   var subcate=$("#usubcate").val();
	   var sregu=$("#usregu").val();
	   var subcode=$("#usubcode").val();
	   var subname=$("#usubname").val();
	   var subshortform=$("#usubshortform").val();
	   var elect=$("#uelect").val();
	   var sta1=$("#uselectstatus").val();
	if(subcate==""){
		alert("select Regulation");
		$("#usubcate").focus();
		return false;
		}
		if(sregu==""){
			 alert("Selelct Regulation");
			 $("#usregu").focus();
			return false;
		}
		if(subcode==""){
			 alert("Enter Subject code");
			 $("#usubcode").focus();
			return false;
		}
		if(subname==""){
			 alert("Enter Subject name");
			 $("#usubname").focus();
			return false;
		}
		if(subshortform==""){
			 alert("Enter Subject shortform");
			 $("#usubshortform").focus();
			return false;
		}
		
		if(elect==""){
			 alert("Select any one elective");
			 $("#uelect").focus();
			return false;
		}
	   if(sta1==""){
			 alert("Select any one status");
			 $("#uselectstatus").focus();
			return false;
		}
	   dataString1="subcat="+subcate+"&regu="+sregu+"&subcode="+subcode+"&subname="+subname+"" +
	   		"&shortform="+subshortform+"&elective="+elect+"&status="+sta1+"&subjectid="+subnameid;
	   $.ajax({
       type:"POST",
       url:"StaffUpdateSubjectDetails",
       async: false,
       data: dataString1,
       success: function(data){
        	isFormValid1=data;
        	 $("#updatesubnamebtn").attr("disabled", true);
        	$('.content-wrapper').html(data);
        	}
	   
 });
	   e.preventDefault();
	   return true;
});
});
return isFormValid1;
}

//subject Name delete page
function deletesubname(getid) {
    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=getid;
    
    		$.ajax({
    		url:"StaffSubjectDelete",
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
//multiple subject Name details delete values
$(document).ready(function() {
	let datastring;
    $(".muldelsubname").click(function(){
    let test = new Array();
    $("input[name='subnamecheckbox']:checked").each(function(){
    test.push($(this).val());
    aert(test);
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
     url:"StaffSubjectDelete",
     async: false,
     data: "values="+test,
     success: function(data){
     $('.content-wrapper').html(data);
     }
	  });
   	 }
    });
});

//class subject allot staffclasssuballotpage page
$(document).ready(function(){
	  $("#substaffallot").unbind("click").click(function(e){
		  
		  e.preventDefault();
		  e.stopPropagation();
		  
		  let sessid=$('#sesid').val();
		  let sesstatus='active';
		  $.ajax({
			  url:'staffclasssuballotpage.jsp?activesession='+sessid+'&sesvalue='+sesstatus,
			  beforeSend: function(result){
				  res.container.append(res.loader);
			  },
		success: function(result){
	      $(".content-wrapper").html(result);
	   res.container.find(res.loader).remove();
}});
});
});

//subject staff allotment
$(document).ready(function()
		{
		$.ajax({
			url:"StaffGetRegulationValues",
			method:"GET",
			data:{operation:'clregu'},
		success:function(data,textStatus,jqXHR){
			
			let obj=$.parseJSON(data);
			
			$.each(obj,function(key,value){
			$('#csregu').append('<option value="'+value.regid+'">'+value.regulation+'</option>')
			});
			/*$('select').formSelect();*/
			},
			error: function (jqHXR,textStatus, errorThrown)
			{
			$('#csregu').append('<option>Regulation Unavailable</option>');
			},
			cache:false
		});	

		$('#csregu').change(function (){
			$('#cssubcode').find('option').remove();
			$('#cssubcode').append('<option value="">Select Sub code');
			
			let regid=$('#csregu').val();
			
			let data={
			operation:"clsubcode",
			regid:regid
			};
			
		//get regid based on subject code 
			
		$.ajax({
		  url: "StaffGetRegulationValues",
		  method: "GET",
		  data: data,
		  success: function (data, textStatus, jqXHR) {
		      let obj = $.parseJSON(data);
		      $.each(obj, function (key, value) {
		          $('#cssubcode').append('<option value="' + value.subjectid + '">' + value.subjectcode + '</option>')
		      });
		     /* $('select').formSelect();*/
		  },
		  error: function (jqXHR, textStatus, errorThrown) {
		  	$('#cssubcode').append('<option>subject code Unavailable</option>');
		  },
		  cache: false
		});
		});
		$('#cssubcode').change(function (){
			$('#cssubname').find('span').remove();
			$('#cssubname').append();
			let subcode=$('#cssubcode').val();
			
			let data={
			operation:"clsubname",
			subcode:subcode
			};
			$.ajax({
				  url: "StaffGetRegulationValues",
				  method: "GET",
				  data: data,
				  success: function (data, textStatus, jqXHR) {
				      let obj = $.parseJSON(data);
				      $.each(obj, function (key, value) {
				          $('#cssubname').append('<span style="color:red;"><b>' + value.subname+ '</b></span>')
				      });
				      },
				  error: function (jqXHR, textStatus, errorThrown) {
				  	$('#cssubname').append('<span style="color:red;"><b>subject code Unavailable</b></span>');
				  },
				  cache: false
				});
		});
		});

//department list displayed in classsubject alotment page
$(document).ready(function()
		{
		$.ajax({
			url:"StaffGetDepartmentValues",
			method:"GET",
			data:{operation:'cldept'},
		success:function(data,textStatus,jqXHR){
			
			let obj=$.parseJSON(data);
			
			$.each(obj,function(key,value){
			$('#csdept').append('<option value="'+value.depid+'">'+value.abbrevation+'</option>')
			});
			/*$('select').formSelect();*/
			},
			error: function (jqHXR,textStatus, errorThrown)
			{
			$('#csdept').append('<option>Department Unavailable</option>');
			},
			cache:false
		});	

		$('#csdept').change(function (){
			$('#csstaff').find('option').remove();
			$('#csstaff').append('<option value="">Select Staff Name');
			
			let depid=$('#csdept').val();
			
			let data={
			operation:"clstaffname",
			depid:depid
			};
			
		//get depid based staff name
			
		$.ajax({
		  url: "StaffGetDepartmentValues",
		  method: "GET",
		  data: data,
		  success: function (data, textStatus, jqXHR) {
		      let obj = $.parseJSON(data);
		      $.each(obj, function (key, value) {
		          $('#csstaff').append('<option value="' + value.facid + '">' + value.facname + '</option>')
		      });
		     /* $('select').formSelect();*/
		  },
		  error: function (jqXHR, textStatus, errorThrown) {
		  	$('#csstaff').append('<option>Staffs Name Unavailable</option>');
		  },
		  cache: false
		});
		
		});
		
		});

//add sub allotment
$(document).ready(function(){
	$("#suballotaddform").validate({
	rules:{
		hsid:{
			required:true,
			
			},
		csclass:{
			required:true
		},
		csregu:
			{
			required:true,
			},
			cssubcode:{
				required:true,
				},
			
				cssubname:{
			required:true
			},
			
			csdept:{
				required:true,
				},
			csstaff:
				{
				required:true,
				
				},
		
				csstatus:{
				required:true,
				}
	},
	messages: {
		hsid:{
			required:"Select proper Session"
			
		},
		csclass:{
			required:"Select proper Class"
		},
		csregu:
			{
			required:"select proper Regulation"
			},
		cssubcode:{
				required:"select proper Subject Code"
				},
			
		cssubname:{
			required:"select proper Subject Name"
			},
			
		csdept:{
				required:"Select Proper Department",
					},
		csstaff:
				{
				required:"select proper Faculty Name"
				},
		csstatus:{
				required:"Select proper status"
				}
			},
	 submitHandler: function(form) {
		 values = $(form).serialize();
         $.ajax({
                      url:"StaffAddSubAllot",
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
         
         
	 }
});
	 }
});	
});	

//subject allot delete page
function delsubstaffallot(getid) {
    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=getid;
    	let sessid=$('#sesid').val();
    		$.ajax({
    		url:"StaffDeleteSubAllot",
    		type:"post",
    		data:"values="+value+"&sessid="+sessid,
    		async: false,
    		success:function(data){
    		$(".content-wrapper").html(data);
    		}
    		});
    }
    return false;
}

//class and staff wise subject allotment list
$(document).ready(function(){
	let sessid=$('#sesid').val();
	let facid=$('#dbfacid').val();
	  $("#cladstaffwisesublist").unbind("click").click(function(e){
		  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "classdstaffwisesublist.jsp?ssid="+sessid+"&facid="+facid, async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//List view in subject List
$(document).ready(function() {
	
	/*$(window).on('load', function() {*/
/*$('#attviewlist').click(function (){*/
	$('#stuattlist').find('tr').remove();
	/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
	let sessid=$('#sesid').val();
	let facid=$('#dbfacid').val();
	
	let data=sessid+facid
					$.ajax({
							method:'POST',
	                        url: "FacidBasedSubName?sessionid="+sessid+"&facid="+facid,
	                        dataType: 'json',
	                        success : function(json) {
	 	                    var info1=json.data;
	 	                    
	 	                    var jsonValue=[];
	 	                    $.each(info1,function(i,item){
	 	                    var data=[];
	 	                    data.push(item)
	 	                    data.push(item.csclassname);
	 	                    data.push(item.cssubcode);
	 	                   data.push(item.cssubjname);
	 	                    data.push(item.csstatus);
	 	                   jsonValue.push(data);
	 	                  });
	 	                  
	 	                 $('#stunamevalues').dataTable({
	 	                    "bDestroy": true
	 	                }).fnDestroy();
	 	                 
	 	                 $('#stuattlist').append(function() {
	 	                    $('#stunamevalues').DataTable( {
	 	                        data: jsonValue,
	 	                        columns: [
	 	                        	{title: 'Si. No.',
	 	                               render: function (data, type, row, meta) {
	 	                                    return meta.row + 1;
	 	                               }
	 	                            },
	 	                            { title: "CLASS NAME" },
	 	                            { title: "SUBJECT CODE" },
	 	                           { title: "SUBJECT NAME" },
	 	                            { title: "STATUS" }  
	 	                        ],
	 	                   "bDestroy": true
	 	                    }).fnDestroy();
	 	                });
	 	                    },
	                        async: false,
	                        global: false,
	                        error: function () {
	                        	$('#stuattlist').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
	                        	               }
	                    });
	/*});*/
});

//student page department and year list
$(document).ready(function()
		{
		$.ajax({
			url:"GetSemesterValues",
			method:"GET",
			data:{operation:'getdepselect'},
		success:function(data,textStatus,jqXHR){
			
			let obj=$.parseJSON(data);
			
			$.each(obj,function(key,value){
			$('#getdepselect').append('<option value="'+value.depid+'">'+value.description+'</option>')
			});
			/*$('select').formSelect();*/
			},
			error: function (jqHXR,textStatus, errorThrown)
			{
			$('#getdepselect').append('<option value="">Department Unavailable</option>');
			},
			cache:false
		});	

		$('#getdepselect').change(function (){
			$('#getyearselect').find('option').remove();
			$('#getyearselect').append('<option>Select Year');
			
			let yid=$('#getdepselect').val();
			
			let data={
			operation:"getyearselect",
			depid:yid
			};
			
		//get year value based on depid in semesterpage

		$.ajax({
		  url: "GetSemesterValues",
		  method: "GET",
		  data: data,
		  success: function (data, textStatus, jqXHR) {
		      let obj = $.parseJSON(data);
		      $.each(obj, function (key, value) {
		          $('#getyearselect').append('<option value="' + value.yid + '">' + value.year + '</option>')
		      });
		     /* $('select').formSelect();*/
		  },
		  error: function (jqXHR, textStatus, errorThrown) {
		  	$('#getyearselect').append('<option>Year Unavailable</option>');
		  },
		  cache: false
		});
		});
		});

//Student page
$(document).ready(function(){
	  $("#addstuform").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let status='inactive';
  $.ajax({url: "staffstudentbasicdetails.jsp?status="+status, 
  	async: false, 
  	success: function(result){
    $(".content-wrapper").html(result);
  }});
});
});

//same as com add to perma address
$("#clickme").click(function() {
	  var text = $('#commadd').val();
	  $('#permaadd').val(text);
	});



//add student details form
$(document).ready(function(){
	let status="inactive";
	$("#studentaddform").validate({
	rules:{
		stusess:{
			required:true,
			},
			stuacaid:{
				required:true,
				},
		stuname:{
			required:true,
			maxlength:39
		},
		cldept:
			{
			required:true,
			},
		clyear:{
				required:true,
				},
			
		sregno:{
				required:true,
				maxlength:29
			},
			
		sdegtype:{
				required:true,
				},
		stupho:
				{
				required:true,
				maxlength:10,
				digits: true
				},
		
		gender:{
				required:true,
				},
		sdate:
				{
				required:true,
				},
		blood:{
					required:true,
					},
				
		nationality:{
					required:true,
					maxlength:10
					},
		religion:{
					required:true,
					},
		community:
					{
					required:true,
					},
		caste:{
					required:true,
					maxlength:19
					},
					
		tongue:{
						required:true,
						},
		fathername:{
						required:true,
						maxlength:19
					},
		mothername:
						{
						required:true,
						maxlength:19
						},
		fatherocc:{
							required:true,
							maxlength:19
							},
						
		motherocc:{
							required:true,
							maxlength:19
						},
						
		commadd:{
							required:true,
							maxlength:199
							},
		permaadd:
							{
							required:true,
							maxlength:199
							},
					
		dist:{
							required:true,
							maxlength:19
							},
		state:
							{
							required:true,
							maxlength:19
							},
		place:{
								required:true,
								maxlength:19
								},
							
			phy:{
								required:true,
								},
		extra:{
								required:true,
								maxlength:19
								},
		marital:
								{
								required:true,
								},
		exam:{
								required:true,
								},
		medium:{
									required:true,
									},
		parentmob:{
								required:true,
								maxlength:10,
								digits:true
									},	
		semail:{
			required:true,
			maxlength:30,
			email: true
		},
		
		spassword:{
			required:true,
			maxlength:19
		},	
		pemail:{
			required:true,
			maxlength:30,
			email: true
		},	
		ppassword:{
			required:true,
			maxlength:19
		},	
		des:{
			required:true,
			maxlength:198
			}
		
	},
	messages: {
		stusess:{
			required:"Select Proper session",
			},
			stuacaid:{
				required:"Select proper Student academic year",
				},
		stuname:{
			required:"Enter Student Name",
			maxlength:"Student Name Maximum length is 39"
		},
		cldept:
			{
			required:"Select proper Department"
			},
		clyear:{
				required:"Select proper Year",
				},
			
		sregno:{
				required:"Enter Student Regno or Roll No.",
				maxlength:"maximum length is 29"
			},
			
		sdegtype:{
				required:"Select Proper Student's degree type",
				},
		stupho:
				{
				required:"Enter Student's Phone no.",
				maxlength:"Maximum length is 10 digits",
				digits:"Only digits allowed here"
				},
		
		gender:{
				required:"Select proper gender here",
				},
		sdate:
				{
				required:"Select proper date here",
				},
		blood:{
					required:"Select proper blood group here",
					},
				
		nationality:{
					required:"Enter students proper nationality here",
					maxlength:"Maximum length is 10"
					},
		religion:{
					required:"Select proper religion here",
					},
		community:
					{
					required:"Select proper religion here",
					},
		caste:{
					required:"Enter proper caste here",
					maxlength:"maximum length is 19"
					},
					
		tongue:{
						required:"Select proper mother tongue here",
						},
		fathername:{
						required:"Enter student's fathername here",
						maxlength:"maximum length is 19 allowed here"
					},
		mothername:
						{
			required:"Enter student's mother name here",
			maxlength:"maximum length is 19 allowed here"
						},
		fatherocc:{
			required:"Enter student's father occupation here",
			maxlength:"maximum length is 19 allowed here"
							},
						
		motherocc:{
			required:"Enter student's mother occupation here",
			maxlength:"maximum length is 19 allowed here"
						},
						
		commadd:{
			required:"Enter student's Communication Address here",
			maxlength:"maximum length is 199 allowed here"
							},
		permaadd:
							{
			required:"Enter student's Permenant Address here",
			maxlength:"maximum length is 199 allowed here"
							},
					
		dist:{
			required:"Enter student's district here",
			maxlength:"maximum Characters length is 19 allowed here"
							},
		state:
							{
			required:"Enter student's state here",
			maxlength:"maximum Characters length is 19 allowed here"
							},
		place:{
			required:"Enter student's Place of birth here",
			maxlength:"maximum Characters length is 19 allowed here"
								},
							
			phy:{
								required:"Select proper option here",
								},
		extra:{
			required:"Enter student's Extra Curricular Activities here",
			maxlength:"Maximum Characters length is 19 allowed here"
								},
		marital:
								{
			required:"Select proper option here",
								},
		exam:{
			required:"Select proper option here",
								},
		medium:{
			required:"Select proper option here",
									},
		parentmob:{
								required:"enter Parents Mobile No",
								maxlength:"Maximum Digits length is 10",
								digits:"only numbers allowed here"
									},	
		semail:{
			required:"enter Stuents Email Id",
			maxlength:"Maximum Digits length is 39",
			email: "Enter proper Email id"
		},
		
		spassword:{
			required:"Enter Students login password",
			maxlength:"Maximum 19 Chracters allwed here"
		},	
		pemail:{
			required:"Enter Parents email id",
			maxlength:"Maximum 30 Chracters allwed here",
			email: "Enter proper Email id"
		},	
		ppassword:{
			required:"Enter Parents login password",
			maxlength:"Maximum 19 Chracters allwed here"
		},	
		des:{
			required:"Enter Students description here",
			maxlength:"maximum 198 Characters Allowed here"
			}
		
			},
	 submitHandler: function(form) {
		 values = $(form).serialize();
         $.ajax({
                      url:"StaffAddStudentBasicDetails?status="+status,
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
         
         
	 }
});
	 }
});	
});	

//update student form
$(document).ready(function(){
	
	$(".editstuup").click(function(){
		 
		/*$("#updateadmitstu-modal").modal("show")*/
		 var stuid=$(this).attr('id'); 
		let status="inactive";
	$.ajax({
	url:"staffstudentbasicdetails.jsp?status="+status,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//update student page department and year details
$(document).ready(function()
		{
		$.ajax({
			url:"GetSemesterValues",
			method:"GET",
			data:{operation:'getdepselect'},
		success:function(data,textStatus,jqXHR){
			
			let obj=$.parseJSON(data);
			
			$.each(obj,function(key,value){
			$('#ugetdepselect').append('<option value="'+value.depid+'">'+value.description+'</option>')
			});
			/*$('select').formSelect();*/
			},
			error: function (jqHXR,textStatus, errorThrown)
			{
			$('#ugetdepselect').append('<option value="">Department Unavailable</option>');
			},
			cache:false
		});	

		$('#ugetdepselect').change(function (){
			$('#ugetyearselect').find('option').remove();
			$('#ugetyearselect').append('<option>Select Year');
			
			let yid=$('#ugetdepselect').val();
			
			let data={
			operation:"getyearselect",
			depid:yid
			};
		//get year value based on depid in update semesterpage

		$.ajax({
		  url: "GetSemesterValues",
		  method: "GET",
		  data: data,
		  success: function (data, textStatus, jqXHR) {
		      let obj = $.parseJSON(data);
		      $.each(obj, function (key, value) {
		          $('#ugetyearselect').append('<option value="' + value.yid + '">' + value.year + '</option>')
		      });
		     /* $('select').formSelect();*/
		  },
		  error: function (jqXHR, textStatus, errorThrown) {
		  	$('#ugetyearselect').append('<option>Year Unavailable</option>');
		  },
		  cache: false
		});
		});
		});

//update Student form details
$(document).ready(function(){
	let status="inactive";
	let stuid=$("#ustuid").val();
	$("#admitstuupdateform").validate({
	rules:{
		ustusess:{
			required:true,
			},
			ustuacaid:{
				required:true,
				},
		ustuname:{
			required:true,
			maxlength:39
		},
		ugetdepselect:
			{
			required:true,
			},
		ugetyearselect:{
				required:true,
				},
			
		usregno:{
				required:true,
				maxlength:29
			},
			
		usdegtype:{
				required:true,
				},
		ustupho:
				{
				required:true,
				maxlength:10,
				digits: true
				},
		
		ugender:{
				required:true,
				},
		udob:
				{
				required:true,
				},
		ublood:{
					required:true,
					},
				
		unationality:{
					required:true,
					maxlength:10
					},
		ureligion:{
					required:true,
					},
		ucommunity:
					{
					required:true,
					},
		ucaste:{
					required:true,
					maxlength:19
					},
					
		utongue:{
						required:true,
						},
		ufathername:{
						required:true,
						maxlength:19
					},
		umothername:
						{
						required:true,
						maxlength:19
						},
		ufatherocc:{
							required:true,
							maxlength:19
							},
						
		umotherocc:{
							required:true,
							maxlength:19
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
					
		udist:{
							required:true,
							maxlength:19
							},
		ustate:
							{
							required:true,
							maxlength:19
							},
		uplace:{
								required:true,
								maxlength:19
								},
							
			uphy:{
								required:true,
								},
		uextra:{
								required:true,
								maxlength:19
								},
		umarital:
								{
								required:true,
								},
		uexam:{
								required:true,
								},
		umedium:{
									required:true,
									},
		uparentmob:{
								required:true,
								maxlength:10,
								digits:true
									},	
		usemail:{
			required:true,
			maxlength:30,
			email: true
		},
		uspassword:{
			required:true,
			maxlength:19
		},	
		upemail:{
			required:true,
			maxlength:30,
			email: true
		},	
		uppassword:{
			required:true,
			maxlength:19
		},	
		udes:{
			required:true,
			maxlength:198
			}
		},
	messages: {
		ustusess:{
			required:"Select Proper session",
			},
			ustuacaid:{
				required:"Select proper academic year",
				},
		ustuname:{
			required:"Enter Student Name",
			maxlength:"Student Name Maximum length is 39"
		},
		ucldept:
			{
			required:"Select proper Department"
			},
		uclyear:{
				required:"Select proper Year",
				},
			
		usregno:{
				required:"Enter Student Regno or Roll No.",
				maxlength:"maximum length is 29"
			},
			
		usdegtype:{
				required:"Select Proper Student's degree type",
				},
		ustupho:
				{
				required:"Enter Student's Phone no.",
				maxlength:"Maximum length is 10 digits",
				digits:"Only digits allowed here"
				},
		
		ugender:{
				required:"Select proper gender here",
				},
		udob:
				{
				required:"Select proper date here",
				},
		ublood:{
					required:"Select proper blood group here",
					},
				
		unationality:{
					required:"Enter students proper nationality here",
					maxlength:"Maximum length is 10"
					},
		ureligion:{
					required:"Select proper religion here",
					},
		ucommunity:
					{
					required:"Select proper religion here",
					},
		ucaste:{
					required:"Enter proper caste here",
					maxlength:"maximum length is 19"
					},
					
		utongue:{
						required:"Select proper mother tongue here",
						},
		ufathername:{
						required:"Enter student's fathername here",
						maxlength:"maximum length is 19 allowed here"
					},
		umothername:
						{
			required:"Enter student's mother name here",
			maxlength:"maximum length is 19 allowed here"
						},
		ufatherocc:{
			required:"Enter student's father occupation here",
			maxlength:"maximum length is 19 allowed here"
							},
						
		umotherocc:{
			required:"Enter student's mother occupation here",
			maxlength:"maximum length is 19 allowed here"
						},
						
		ucommadd:{
			required:"Enter student's Communication Address here",
			maxlength:"maximum length is 199 allowed here"
							},
		upermaadd:
							{
			required:"Enter student's Permenant Address here",
			maxlength:"maximum length is 199 allowed here"
							},
					
		udist:{
			required:"Enter student's district here",
			maxlength:"maximum Characters length is 19 allowed here"
							},
		ustate:
							{
			required:"Enter student's state here",
			maxlength:"maximum Characters length is 19 allowed here"
							},
		uplace:{
			required:"Enter student's Place of birth here",
			maxlength:"maximum Characters length is 19 allowed here"
								},
							
			uphy:{
				required:"Select proper option here",
								},
		uextra:{
			required:"Enter student's Extra Curricular Activities here",
			maxlength:"Maximum Characters length is 19 allowed here"
								},
		umarital:
								{
			required:"Select proper option here",
								},
		uexam:{
			required:"Select proper option here",
								},
		umedium:{
			required:"Select proper option here",
									},
		uparentmob:{
								required:"enter Parents Mobile No",
								maxlength:"Maximum Digits length is 10",
								digits:"only numbers allowed here"
									},	
		usemail:{
			required:"enter Stuents Email Id",
			maxlength:"Maximum Digits length is 39",
			email: "Enter proper Email id"
		},
		
		uspassword:{
			required:"Enter Students login password",
			maxlength:"Maximum 19 Chracters allwed here"
		},	
		upemail:{
			required:"Enter Parents email id",
			maxlength:"Maximum 30 Chracters allwed here",
			email: "Enter proper Email id"
		},	
		uppassword:{
			required:"Enter Parents login password",
			maxlength:"Maximum 19 Chracters allwed here"
		},	
		udes:{
			required:"Enter Students description here",
			maxlength:"maximum 198 Characters Allowed here"
			}
		
			},
	 submitHandler: function(form) {
		 values = $(form).serialize();
         $.ajax({
                      url:"StaffUpdateBasicStudentDetail?status="+status+"&stuid="+stuid,
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
         
         
	 }
});
	 }
});	
});	

//Student image add page
$(document).ready(function(){
	let status="inactive";
	  $("#studentimageaddpage").unbind("click").click(function(){
	  $.ajax({url: "staffstudentimageadd.jsp?status="+status, 
  	success: function(result){
    $(".content-wrapper").html(result);
  }});
});
});

//student image add pop up
$(document).ready(function(){
	let status="inactive";
	$(".stuimageadd").click(function(){
		$("#stuimgaddpage-modal").modal("show")
		 var stuid=$(this).attr('id'); 
		alert(stuid);
	$.ajax({
	url:"staffstudentimageadd.jsp?status="+status+"&stuid="+stuid,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//students image add
$(document).ready(function(){
	  $("#studentimageadd").unbind("click").click(function(){
		  var stuid=document.getElementById("imstuid").value;
var fd = new FormData();  
let filesize=($("#stufile")[0].files[0].size / 1024);
if(filesize<26)
	{
fd.append('file', $('#stufile')[0].files[0] );
}
else
	{
	alert("Image File maximum size must be 26 kb");
	return false;
	}
$.ajax({
url: 'StaffAddStudentImage?stuid='+stuid,
data: fd,
processData: false,
contentType: false,
type: 'POST',
success: function(data){
	  alert(data);
	  $(".content-wrapper").html(data);
  }
});
});
});


//student Image update
$(document).ready(function(){
	  $("#stuimguppage").unbind("click").click(function(){
		  let status="active";
	  $.ajax({url: "staffstudentimageupdate.jsp?status="+status, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//Student image update pop up
$(document).ready(function(){
	$(".studentimgup").click(function(){
		$("#stuimagepopup-modal").modal("show")
		 var stuid=$(this).attr('id'); 
		let status="active";
	$.ajax({
	url:"staffstudentimageupdate.jsp?stuid="+stuid+"&status="+status,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//student image update 
$(document).ready(function(){
	  $("#studentphotoupddate").unbind("click").click(function(){
		  var stuid=document.getElementById("imstuid").value;
		  alert(stuid);
var fd = new FormData();  
let filesize=($("#file")[0].files[0].size / 1024);
if(filesize<26)
	{
fd.append('file', $('#file')[0].files[0] );
}
else
	{
	alert("Image File maximum size must be 26 kb");
	return false;
	}
$.ajax({
url: 'StaffUpdateStudentImage?stuid='+stuid,
data: fd,
processData: false,
contentType: false,
type: 'POST',
success: function(data){
	  alert(data);
	  $(".content-wrapper").html(data);
}
});
});
});

//Student delete page
function deletestudetails(id) {
    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	alert(value);
    		$.ajax({
    		url:"StaffDeleteStudent",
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
//multiple Student details delete values
$(document).ready(function() {
	let datastring;
    $(".muldelstudetails").click(function(){
       let test = new Array();
        $("input[name='studetailcheckbox']:checked").each(function() {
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
     url:"StaffDeleteStudent",
     async: false,
     data: "values="+test,
     success: function(data){
     $('.content-wrapper').html(data);
}
 });
 }
    });
});

//Department wise student list
$(document).ready(function(){
	  $("#deptwisestu").unbind("click").click(function(){
		  let status="inactive";
	  $.ajax({url: "staffdeptwisestulist.jsp?status="+status, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//department list select in deptwisere
function deptbasedstulist(depidvalue)
{
	let name=$("#deptselect>option:selected").text();
	let status="inactive";
	    $.ajax({
	       type:"POST",
	        url:"staffdeptwisestulist.jsp",
	        async: false,
	        data: "depid="+depidvalue+"&status="+status+"&name="+name,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
	}	


//Year wise student list
$(document).ready(function(){
	  $("#yearwisestu").unbind("click").click(function(){
		  let status="inactive";
	  $.ajax({url: "staffyearwisestulist.jsp?status="+status, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});


//yearwisestulist page
$('#ydeptvalue').change(function (){
	$('#yyearvalue').find('option').remove();
	$('#yyearvalue').append('<option value="">Select Year');
	
	let yid=$('#ydeptvalue').val();
	
	let data={
	operation:"getyearselect",
	depid:yid
	};
	
$.ajax({
url: "GetSemesterValues",
method: "GET",
data: data,
success: function (data, textStatus, jqXHR) {
    let obj = $.parseJSON(data);
    $.each(obj, function (key, value) {
        $('#yyearvalue').append('<option value="' + value.yid + '">' + value.year + '</option>')
    });
   /* $('select').formSelect();*/
},
error: function (jqXHR, textStatus, errorThrown) {
	$('#yyearvalue').append('<option value="">Year Unavailable</option>');
},
cache: false
});
});

//Year list select in Yearwisestulist page
function yearbasedstulist(yidvalue)
{
	let depid=$("#ydeptvalue").val();
	let name=$("#ydeptvalue>option:selected").text();
	let yname=$("#yyearvalue>option:selected").text();
	let status="inactive";
	    $.ajax({
	       type:"POST",
	        url:"staffyearwisestulist.jsp",
	        async: false,
	        data: "depid="+depid+"&yname="+yname+"&yid="+yidvalue+"&status="+status+"&name="+name,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
	}

//student Register no update
$(document).ready(function(){
	  $("#sturegnoupdate").unbind("click").click(function(){
		  let status="inactive";
	  $.ajax({url: "staffsturegnoupdate.jsp?status="+status, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//Student Register No. update pop up
$(document).ready(function(){
	$(".sturegnoup").click(function(){
		/*$("#sturegnopopup-modal").modal("show")*/
		 var stuid=$(this).attr('id'); 
		let status="inactive";
	$.ajax({
	url:"staffsturegnoupdate.jsp?stuid="+stuid+"&status="+status,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//student's Register no update 
$(document).ready(function(){
	  $("#studentregnoup").unbind("click").click(function(){
		  var stuid=document.getElementById("imstuid").value;
let sturegno=$("#sturegno").val();
$.ajax({
url: "StaffUpdateStudentRegno?stuid="+stuid+"&sturegno="+sturegno,
type: 'POST',
data: "stuid="+stuid+"&sturegno="+sturegno,
async:false,
success: function(data){
	   $(".content-wrapper").html(data);
}
});
});
});

//student mobile no update
$(document).ready(function(){
	  $("#studentmobnoupdate").unbind("click").click(function(){
		  let status="inactive";
	  $.ajax({url: "staffstudentmobnoupdate.jsp?status="+status, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//Student Mobile No. update pop up
$(document).ready(function(){
	$(".studentmobup").click(function(){
		/*$("#stumobnopopup-modal").modal("show")*/
		 var stuid=$(this).attr('id'); 
		let status="inactive";
	$.ajax({
	url:"staffstudentmobnoupdate.jsp?stuid="+stuid+"&status="+status,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//student's parent mobile no update 
$(document).ready(function(){
	  $("#studentmobnoup").unbind("click").click(function(){
		  var stuid=document.getElementById("imstuid").value;
let pmobno=$("#pmobno").val();
$.ajax({
url: "StaffUpdateStudentPhoneno?stuid="+stuid+"&pmbno="+pmobno,
type: 'POST',
data: "stuid="+stuid+"&pmobno="+pmobno,
async:false,

success: function(data){
	   $(".content-wrapper").html(data);
}
});
});
});

//student Address update
$(document).ready(function(){
	  $("#stuaddupdate").unbind("click").click(function(){
		  let status="inactive";
	  $.ajax({url: "staffstuaddressupdate.jsp?status="+status, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//Student address update pop up
$(document).ready(function(){
	$(".studentaddup").click(function(){
		/*$("#stumobnopopup-modal").modal("show")*/
		 var stuid=$(this).attr('id'); 
		let status="inactive";
	$.ajax({
	url:"staffstuaddressupdate.jsp?stuid="+stuid+"&status="+status,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});


//student's address update 
$(document).ready(function(){
	  $("#studentaddressup").unbind("click").click(function(){
		  var stuid=document.getElementById("imstuid").value;
let commadd=$("#commadd").val();
let permaadd=$("#permaadd").val();
$.ajax({
url: "StaffUpdateStudentAddress?stuid="+stuid+"&commadd="+commadd+"&permaadd="+permaadd,
type: 'POST',
data: "stuid="+stuid+"&commadd="+commadd+"&permaadd="+permaadd,
async:false,

success: function(data){
	   $(".content-wrapper").html(data);
}
});
});
});

//student class based list
$(document).ready(function(){
	  $("#addstuinclass").unbind("click").click(function(){
		  let status="inactive";
	  $.ajax({url: "staffaddstuclasslist.jsp?status="+status, 
	success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//Student added into class page
function stuclassbasedstulist(yidvalue)
{
	let stusession=$("#stusession").val();
	let depid=$("#ydeptvalue").val();
	let name=$("#ydeptvalue>option:selected").text();
	let yname=$("#yyearvalue>option:selected").text();
	let sesname=$("#stusession>option:selected").text();
	let status="inactive";
	    $.ajax({
	       type:"POST",
	        url:"staffaddstuclasslist.jsp",
	        async: false,
	        data: "sid="+stusession+"&sesname="+sesname+"&depid="+depid+"&yname="+yname+"&yid="+yidvalue+"&status="+status+"&name="+name,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
	}

//student add into class addstuclasslist page
function addstuclassdetails()
{
	let sid=$(':hidden#sid').val();
	
	let csdepid=$(':hidden#csdepid').val();
	
	let csyyid=$(':hidden#csyyid').val();
	
	let claslist=$('#claslist').val();
	
	let sstatus="active";
	var arr = [];
	let i=0;
    $('.checkbox:checked').each(function () {
        arr[i++] = $(this).val();
        
    });
    let length=arr.length;
    if(sid === 'null' || sid === '' || sid === null || csdepid === 'null' || csdepid === '' || csdepid === null || csyyid === 'null' || csyyid === '' || csyyid === null)   /*|| csdepid != 'null' || csyyid != 'null' */
		{
		alert("Check these values Select these fields");
		$('#selcardbody').addClass('green-border');
		$("#selcardbody").fadeIn("slow");
		return false;
		}
	else if(length === 'null' || length === '' || length===null || length == 0)
		{
		alert("select proper student(s)");
		$('#studenttable').addClass('green-border');
		$("#studenttable").fadeIn("slow");
		}
	else if(claslist=== 'null' || claslist === '' || claslist === null)
		{
		alert("select proper Class Name");
		$('#claslist').addClass('green-border');
		}
	else 
		{
		$('#selcardbody').removeClass('green-border');
		$('#studenttable').removeClass('green-border');
		$('#claslist').removeClass('green-border');
	   var dataString="values="+arr+"&sid="+sid+"&cid="+claslist+"&sstatus="+sstatus;
	  $.ajax({
       type:"POST",
        url:"StaffCreateStuClass",
        async: false,
        data: dataString,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
	 }
}

//Student added page
$(document).ready(function(){
	  $("#adactivestu").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let status='active';
  $.ajax({url: "staffstuactivedetail.jsp?status="+status, 
  	async: false, 
  	success: function(result){
    $(".content-wrapper").html(result);
  }});
});
});

//update active student form
$(document).ready(function(){
	
	$(".editacstuup").click(function(){
		 
		/*$("#updateadmitstu-modal").modal("show")*/
		 var stuid=$(this).attr('id'); 
		let status="active";
	$.ajax({
	url:"staffstuactivedetail.jsp?status="+status,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//update Student form details
$(document).ready(function(){
	let status="active";
	let stuid=$("#ustuid").val();
	$("#activestuupdateform").validate({
	rules:{
		ustusess:{
			required:true,
			},
		ustuname:{
			required:true,
			maxlength:39
		},
		ugetdepselect:
			{
			required:true,
			},
		ugetyearselect:{
				required:true,
				},
			
		usregno:{
				required:true,
				maxlength:29
			},
			
		usdegtype:{
				required:true,
				},
		ustupho:
				{
				required:true,
				maxlength:10,
				digits: true
				},
		
		ugender:{
				required:true,
				},
		udob:
				{
				required:true,
				},
		ublood:{
					required:true,
					},
				
		unationality:{
					required:true,
					maxlength:10
					},
		ureligion:{
					required:true,
					},
		ucommunity:
					{
					required:true,
					},
		ucaste:{
					required:true,
					maxlength:19
					},
					
		utongue:{
						required:true,
						},
		ufathername:{
						required:true,
						maxlength:19
					},
		umothername:
						{
						required:true,
						maxlength:19
						},
		ufatherocc:{
							required:true,
							maxlength:19
							},
						
		umotherocc:{
							required:true,
							maxlength:19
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
					
		udist:{
							required:true,
							maxlength:19
							},
		ustate:
							{
							required:true,
							maxlength:19
							},
		uplace:{
								required:true,
								maxlength:19
								},
							
			uphy:{
								required:true,
								},
		uextra:{
								required:true,
								maxlength:19
								},
		umarital:
								{
								required:true,
								},
		uexam:{
								required:true,
								},
		umedium:{
									required:true,
									},
		uparentmob:{
								required:true,
								maxlength:10,
								digits:true
									},	
		usemail:{
			required:true,
			maxlength:30,
			email: true
		},
		
		uspassword:{
			required:true,
			maxlength:19
		},	
		upemail:{
			required:true,
			maxlength:30,
			email: true
		},	
		uppassword:{
			required:true,
			maxlength:19
		},	
		udes:{
			required:true,
			maxlength:198
			}
		
	},
	messages: {
		ustusess:{
			required:"Select Proper session",
			},
		ustuname:{
			required:"Enter Student Name",
			maxlength:"Student Name Maximum length is 39"
		},
		ucldept:
			{
			required:"Select proper Department"
			},
		uclyear:{
				required:"Select proper Year",
				},
			
		usregno:{
				required:"Enter Student Regno or Roll No.",
				maxlength:"maximum length is 29"
			},
			
		usdegtype:{
				required:"Select Proper Student's degree type",
				},
		ustupho:
				{
				required:"Enter Student's Phone no.",
				maxlength:"Maximum length is 10 digits",
				digits:"Only digits allowed here"
				},
		
		ugender:{
				required:"Select proper gender here",
				},
		udob:
				{
				required:"Select proper date here",
				},
		ublood:{
					required:"Select proper blood group here",
					},
				
		unationality:{
					required:"Enter students proper nationality here",
					maxlength:"Maximum length is 10"
					},
		ureligion:{
					required:"Select proper religion here",
					},
		ucommunity:
					{
					required:"Select proper religion here",
					},
		ucaste:{
					required:"Enter proper caste here",
					maxlength:"maximum length is 19"
					},
					
		utongue:{
						required:"Select proper mother tongue here",
						},
		ufathername:{
						required:"Enter student's fathername here",
						maxlength:"maximum length is 19 allowed here"
					},
		umothername:
						{
			required:"Enter student's mother name here",
			maxlength:"maximum length is 19 allowed here"
						},
		ufatherocc:{
			required:"Enter student's father occupation here",
			maxlength:"maximum length is 19 allowed here"
							},
						
		umotherocc:{
			required:"Enter student's mother occupation here",
			maxlength:"maximum length is 19 allowed here"
						},
						
		ucommadd:{
			required:"Enter student's Communication Address here",
			maxlength:"maximum length is 199 allowed here"
							},
		upermaadd:
							{
			required:"Enter student's Permenant Address here",
			maxlength:"maximum length is 199 allowed here"
							},
					
		udist:{
			required:"Enter student's district here",
			maxlength:"maximum Characters length is 19 allowed here"
							},
		ustate:
							{
			required:"Enter student's state here",
			maxlength:"maximum Characters length is 19 allowed here"
							},
		uplace:{
			required:"Enter student's Place of birth here",
			maxlength:"maximum Characters length is 19 allowed here"
								},
							
			uphy:{
				required:"Select proper option here",
								},
		uextra:{
			required:"Enter student's Extra Curricular Activities here",
			maxlength:"Maximum Characters length is 19 allowed here"
								},
		umarital:
								{
			required:"Select proper option here",
								},
		uexam:{
			required:"Select proper option here",
								},
		umedium:{
			required:"Select proper option here",
									},
		uparentmob:{
								required:"enter Parents Mobile No",
								maxlength:"Maximum Digits length is 10",
								digits:"only numbers allowed here"
									},	
		usemail:{
			required:"enter Stuents Email Id",
			maxlength:"Maximum Digits length is 39",
			email: "Enter proper Email id"
		},
		
		uspassword:{
			required:"Enter Students login password",
			maxlength:"Maximum 19 Chracters allwed here"
		},	
		upemail:{
			required:"Enter Parents email id",
			maxlength:"Maximum 30 Chracters allwed here",
			email: "Enter proper Email id"
		},	
		uppassword:{
			required:"Enter Parents login password",
			maxlength:"Maximum 19 Chracters allwed here"
		},	
		udes:{
			required:"Enter Students description here",
			maxlength:"maximum 198 Characters Allowed here"
			}
		
			},
	 submitHandler: function(form) {
		 values = $(form).serialize();
         $.ajax({
                      url:"StaffUpdateActiveStudentDetail?status="+status+"&stuid="+stuid,
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
    }
});
	 }
});	
});

//Class wise active student list
$(document).ready(function(){
	  $("#clawiseacstu").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
	    let dbfacid=$('#dbfacid').val();
	   $.ajax({url: "staffclawiseactstulist.jsp?sessid="+sessid+'&dbfacid='+dbfacid, 
	async: false, 
	success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//select class list in clawiseactstulist page
function clawiseact(cidvalue)
{
	let sessid=$('#sesid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=cidvalue;
	
		let status="active";
	    $.ajax({
	       type:"POST",
	        url:"staffclawiseactstulist.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&cname="+cname+"&status="+status,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
	}

//your Class wise active student list
$(document).ready(function(){
	  $("#yourclawiseacstu").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
	    let dbfacid=$('#dbfacid').val();
	   $.ajax({url: "yourstaffclawiseactstulist.jsp?sessid="+sessid+'&dbfacid='+dbfacid, 
	async: false, 
	success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//select your class list in clawiseactstulist page
function yourclawiseact(cidvalue)
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=cidvalue;
	
		let status="active";
	    $.ajax({
	       type:"POST",
	        url:"yourstaffclawiseactstulist.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&cname="+cname+"&status="+status+'&dbfacid='+dbfacid,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
	}

//your student update active form
$(document).ready(function(){
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	$(".youreditacstuup").click(function(){
		 
		/*$("#updateadmitstu-modal").modal("show")*/
		 var stuid=$(this).attr('id'); 
		let status="active";
	$.ajax({
	url:"yourstaffclawiseactstulist.jsp?status="+status+"&sessid="+sessid+'&dbfacid='+dbfacid,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//update Student form details
$(document).ready(function(){
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let status="active";
	let stuid=$("#ustuid").val();
	$("#youractivestuupdateform").validate({
	rules:{
		ustusess:{
			required:true,
			},
		ustuname:{
			required:true,
			maxlength:39
		},
		ugetdepselect:
			{
			required:true,
			},
		ugetyearselect:{
				required:true,
				},
			
		usregno:{
				required:true,
				maxlength:29
			},
			
		usdegtype:{
				required:true,
				},
		ustupho:
				{
				required:true,
				maxlength:10,
				digits: true
				},
		
		ugender:{
				required:true,
				},
		udob:
				{
				required:true,
				},
		ublood:{
					required:true,
					},
				
		unationality:{
					required:true,
					maxlength:10
					},
		ureligion:{
					required:true,
					},
		ucommunity:
					{
					required:true,
					},
		ucaste:{
					required:true,
					maxlength:19
					},
					
		utongue:{
						required:true,
						},
		ufathername:{
						required:true,
						maxlength:19
					},
		umothername:
						{
						required:true,
						maxlength:19
						},
		ufatherocc:{
							required:true,
							maxlength:19
							},
						
		umotherocc:{
							required:true,
							maxlength:19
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
					
		udist:{
							required:true,
							maxlength:19
							},
		ustate:
							{
							required:true,
							maxlength:19
							},
		uplace:{
								required:true,
								maxlength:19
								},
							
			uphy:{
								required:true,
								},
		uextra:{
								required:true,
								maxlength:19
								},
		umarital:
								{
								required:true,
								},
		uexam:{
								required:true,
								},
		umedium:{
									required:true,
									},
		uparentmob:{
								required:true,
								maxlength:10,
								digits:true
									},	
		usemail:{
			required:true,
			maxlength:30,
			email: true
		},
		
		uspassword:{
			required:true,
			maxlength:19
		},	
		upemail:{
			required:true,
			maxlength:30,
			email: true
		},	
		uppassword:{
			required:true,
			maxlength:19
		},	
		udes:{
			required:true,
			maxlength:198
			}
		
	},
	messages: {
		ustusess:{
			required:"Select Proper session",
			},
		ustuname:{
			required:"Enter Student Name",
			maxlength:"Student Name Maximum length is 39"
		},
		ucldept:
			{
			required:"Select proper Department"
			},
		uclyear:{
				required:"Select proper Year",
				},
			
		usregno:{
				required:"Enter Student Regno or Roll No.",
				maxlength:"maximum length is 29"
			},
			
		usdegtype:{
				required:"Select Proper Student's degree type",
				},
		ustupho:
				{
				required:"Enter Student's Phone no.",
				maxlength:"Maximum length is 10 digits",
				digits:"Only digits allowed here"
				},
		
		ugender:{
				required:"Select proper gender here",
				},
		udob:
				{
				required:"Select proper date here",
				},
		ublood:{
					required:"Select proper blood group here",
					},
				
		unationality:{
					required:"Enter students proper nationality here",
					maxlength:"Maximum length is 10"
					},
		ureligion:{
					required:"Select proper religion here",
					},
		ucommunity:
					{
					required:"Select proper religion here",
					},
		ucaste:{
					required:"Enter proper caste here",
					maxlength:"maximum length is 19"
					},
					
		utongue:{
						required:"Select proper mother tongue here",
						},
		ufathername:{
						required:"Enter student's fathername here",
						maxlength:"maximum length is 19 allowed here"
					},
		umothername:
						{
			required:"Enter student's mother name here",
			maxlength:"maximum length is 19 allowed here"
						},
		ufatherocc:{
			required:"Enter student's father occupation here",
			maxlength:"maximum length is 19 allowed here"
							},
						
		umotherocc:{
			required:"Enter student's mother occupation here",
			maxlength:"maximum length is 19 allowed here"
						},
						
		ucommadd:{
			required:"Enter student's Communication Address here",
			maxlength:"maximum length is 199 allowed here"
							},
		upermaadd:
							{
			required:"Enter student's Permenant Address here",
			maxlength:"maximum length is 199 allowed here"
							},
					
		udist:{
			required:"Enter student's district here",
			maxlength:"maximum Characters length is 19 allowed here"
							},
		ustate:
							{
			required:"Enter student's state here",
			maxlength:"maximum Characters length is 19 allowed here"
							},
		uplace:{
			required:"Enter student's Place of birth here",
			maxlength:"maximum Characters length is 19 allowed here"
								},
							
			uphy:{
				required:"Select proper option here",
								},
		uextra:{
			required:"Enter student's Extra Curricular Activities here",
			maxlength:"Maximum Characters length is 19 allowed here"
								},
		umarital:
								{
			required:"Select proper option here",
								},
		uexam:{
			required:"Select proper option here",
								},
		umedium:{
			required:"Select proper option here",
									},
		uparentmob:{
								required:"enter Parents Mobile No",
								maxlength:"Maximum Digits length is 10",
								digits:"only numbers allowed here"
									},	
		usemail:{
			required:"enter Stuents Email Id",
			maxlength:"Maximum Digits length is 39",
			email: "Enter proper Email id"
		},
		
		uspassword:{
			required:"Enter Students login password",
			maxlength:"Maximum 19 Chracters allwed here"
		},	
		upemail:{
			required:"Enter Parents email id",
			maxlength:"Maximum 30 Chracters allwed here",
			email: "Enter proper Email id"
		},	
		uppassword:{
			required:"Enter Parents login password",
			maxlength:"Maximum 19 Chracters allwed here"
		},	
		udes:{
			required:"Enter Students description here",
			maxlength:"maximum 198 Characters Allowed here"
			}
		
			},
	 submitHandler: function(form) {
		 values = $(form).serialize();
         $.ajax({
                      url:"YourStaffUpdateActiveStudentDetail?status="+status+"&stuid="+stuid+"&sessid="+sessid+'&dbfacid='+dbfacid,
                      type: "post",
                      data: values,
                      success: function(data){
                     $(".content-wrapper").html(data);	
    }
});
	 }
});	
});

//multiple Student details delete values
$(document).ready(function() {
	let datastring;
    $(".muldelacstudetail").click(function(){
    	var arr = [];
    	let i=0;
        $('.checkbox:checked').each(function () {
            arr[i++] = $(this).val();
            
        });
        alert(arr);
        let length=arr.length;
         if(length === 'null' || length === '' || length===null || length == 0)
		{
		alert("select proper student(s)");
		$('#studenttable').addClass('green-border');
		$("#studenttable").fadeIn("slow");
		}
        else
        	{
 $.ajax({
    type:"POST",
     url:"YourDeleteStuClass",
     async: false,
     data: "scid="+arr,
     success: function(data){
      $('.content-wrapper').html(data);
}
 });
 }
    });
});

//your Class wise Regno update student list
$(document).ready(function(){
	  $("#yoursturegnoupdate").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
	    let dbfacid=$('#dbfacid').val();
	   $.ajax({url: "yourstaffclassregnoupdate.jsp?sessid="+sessid+'&dbfacid='+dbfacid, 
	async: false, 
	success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//select your class list register no update in clawiseactstulist page
function yourclawiseregnoact(cidvalue)
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=cidvalue;
	
		let status="active";
	    $.ajax({
	       type:"POST",
	        url:"yourstaffclassregnoupdate.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&cname="+cname+"&status="+status+'&dbfacid='+dbfacid,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
	}

//your Student Register No. update pop up
$(document).ready(function(){
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	$(".yoursturegnoup").click(function(){
		/*$("#sturegnopopup-modal").modal("show")*/
		 var stuid=$(this).attr('id'); 
		let status="active";
	$.ajax({
	url:"yourstaffclassregnoupdate.jsp?stuid="+stuid+"&status="+status+"&sessid="+sessid+"&dbfacid="+dbfacid,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//your student's Register no update 
$(document).ready(function(){
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	  $("#studentregnoup").unbind("click").click(function(){
		  var stuid=document.getElementById("imstuid").value;
let sturegno=$("#sturegno").val();
$.ajax({
url: "YourStaffUpdateStudentRegno?stuid="+stuid+"&sturegno="+sturegno+"&sessid="+sessid+'&dbfacid='+dbfacid,
type: 'POST',
data: "stuid="+stuid+"&sturegno="+sturegno+"&sessid="+sessid+"&dbfacid="+dbfacid,
async:false,
success: function(data){
	   $(".content-wrapper").html(data);
}
});
});
});

//your Class wise parent No update student list
$(document).ready(function(){
	  $("#yourstudentmobnoupdate").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
	    let dbfacid=$('#dbfacid').val();
	   $.ajax({url: "yourstaffclassmobnoupdate.jsp?sessid="+sessid+'&dbfacid='+dbfacid, 
	async: false, 
	success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//select your class list parent no update in clawiseactstulist page
function yourclawisemobnoact(cidvalue)
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=cidvalue;
	
		let status="active";
	    $.ajax({
	       type:"POST",
	        url:"yourstaffclassmobnoupdate.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&cname="+cname+"&status="+status+'&dbfacid='+dbfacid,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
	}

//your Student Parent No. update pop up
$(document).ready(function(){
	$(".yourstudentmobup").click(function(){
		/*$("#stumobnopopup-modal").modal("show")*/
		let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
		 var stuid=$(this).attr('id'); 
		let status="inactive";
	$.ajax({
	url:"yourstaffclassmobnoupdate.jsp?stuid="+stuid+"&status="+status+"&sessid="+sessid+"&dbfacid="+dbfacid,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//your student's Parent no update 
$(document).ready(function(){
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	  $("#yourstudentmobnoup").unbind("click").click(function(){
		  var stuid=document.getElementById("imstuid").value;
		  let pmobno=$("#pmobno").val();
$.ajax({
url: "YourStaffUpdateStudentPhoneno?stuid="+stuid+"&pmobno="+pmobno+"&sessid="+sessid+'&dbfacid='+dbfacid,
type: 'POST',
data: "stuid="+stuid+"&pmobno="+pmobno+"&sessid="+sessid+"&dbfacid="+dbfacid,
async:false,
success: function(data){
	   $(".content-wrapper").html(data);
}
});
});
});

//your Class wise Address update student list
$(document).ready(function(){
	  $("#yourstuaddupdate").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
	    let dbfacid=$('#dbfacid').val();
	   $.ajax({url: "yourstaffclassaddressupdate.jsp?sessid="+sessid+'&dbfacid='+dbfacid, 
	async: false, 
	success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//select your class list address update in clawiseactstulist page
function yourclawiseaddressact(cidvalue)
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=cidvalue;
	
		let status="active";
	    $.ajax({
	       type:"POST",
	        url:"yourstaffclassaddressupdate.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&cname="+cname+"&status="+status+'&dbfacid='+dbfacid,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
}

//your Student address update pop up
$(document).ready(function(){
	$(".yourstudentaddup").click(function(){
		/*$("#stuaddpopup-modal").modal("show")*/
		let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
		 var stuid=$(this).attr('id'); 
		let status="inactive";
	$.ajax({
	url:"yourstaffclassaddressupdate.jsp?stuid="+stuid+"&status="+status+"&sessid="+sessid+"&dbfacid="+dbfacid,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//student's address update 
$(document).ready(function(){
	  $("#yourstudentaddressup").unbind("click").click(function(){
		  var stuid=document.getElementById("imstuid").value;
let commadd=$("#commadd").val();
let permaadd=$("#permaadd").val();
let sessid=$('#sesid').val();
let dbfacid=$('#dbfacid').val();
$.ajax({
url: "YourStaffUpdateStudentAddress?stuid="+stuid+"&commadd="+commadd+"&permaadd="+permaadd+"&sessid="+sessid+"&dbfacid="+dbfacid,
type: 'POST',
data: "stuid="+stuid+"&commadd="+commadd+"&permaadd="+permaadd+"&sessid="+sessid+"&dbfacid="+dbfacid,
async:false,

success: function(data){
	   $(".content-wrapper").html(data);
}
});
});
});

//your Class wise Photo update student list
$(document).ready(function(){
	  $("#yourstuimguppage").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
	    let dbfacid=$('#dbfacid').val();
	   $.ajax({url: "yourstaffclassphotoupdate.jsp?sessid="+sessid+'&dbfacid='+dbfacid, 
	async: false, 
	success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//select your class list address update in clawiseactstulist page
function yourclawisephotoact(cidvalue)
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=cidvalue;
	
		let status="active";
	    $.ajax({
	       type:"POST",
	        url:"yourstaffclassphotoupdate.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&cname="+cname+"&status="+status+'&dbfacid='+dbfacid,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
}

//Student image update pop up
$(document).ready(function(){
	$(".yourstudentimgup").click(function(){
		//$("#stuimagepopup-modal").modal("show")
		var stuid=$(this).attr('id'); 
		let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
		
		
	alert(stuid);
	console.log(stuid);
		let status="active";
	$.ajax({
	url:"yourstaffclassphotoupdate.jsp?stuid="+stuid+"&status="+status+"&sessid="+sessid+"&dbfacid="+dbfacid,
	type:"post",
	data:"stuid="+stuid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

//student image update 
$(document).ready(function(){
	  $("#yourstuphotoupdate").unbind("click").click(function(){
		  let sessid=$('#sesid').val();
			let dbfacid=$('#dbfacid').val();
		  var stuid=document.getElementById("imstuid").value;
		
		var fd = new FormData();  
let filesize=($("#file")[0].files[0].size / 1024);
if(filesize<26)
	{
fd.append('file', $('#file')[0].files[0] );
}
else
	{
	alert("Image File maximum size must be 26 kb");
	return false;
	}
$.ajax({
url: 'YourStaffUpdateStudentImage?stuid='+stuid+"&sessid="+sessid+"&dbfacid="+dbfacid,
data: fd,
processData: false,
contentType: false,
type: 'POST',
success: function(data){
	  alert(data);
	  $(".content-wrapper").html(data);
}
});
});
});

//Time Table Page
$(document).ready(function(){
	  $("#stafftimetablepage").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "stafftimetablepage.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//time table stafftimetable page
function stafftimetable(cidvalue)
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=cidvalue;
	
		let status="active";
	    $.ajax({
	       type:"POST",
	        url:"stafftimetablepage.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&cname="+cname+"&status="+status+'&dbfacid='+dbfacid,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
}

//days value display in timetablepage
$('#tidays').change(function (){
	$('#tiperiod1').find('option').remove();
	$('#tiperiod1').append('<option value="">Select Subject');
	$('#tiperiod2').find('option').remove();
	$('#tiperiod2').append('<option value="">Select Subject');
	$('#tiperiod3').find('option').remove();
	$('#tiperiod3').append('<option value="">Select Subject');
	$('#tiperiod4').find('option').remove();
	$('#tiperiod4').append('<option value="">Select Subject');
	$('#tiperiod5').find('option').remove();
	$('#tiperiod5').append('<option value="">Select Subject');
	$('#tiperiod6').find('option').remove();
	$('#tiperiod6').append('<option value="">Select Subject');
	$('#tiperiod7').find('option').remove();
	$('#tiperiod7').append('<option value="">Select Subject');
	$('#tiperiod8').find('option').remove();
	$('#tiperiod8').append('<option value="">Select Subject');
	
	/*let tisession=$('#tisession').val();
	let ticname=$('#ticname').val();*/
	
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cid=$('#cscid').val();
	let data=sessid+cid
				$.ajax({
				     type: "GET",
	                        url: "GetDayBasedSubject?tisession="+sessid+"&ticname="+cid,
	                        dataType: 'json',
	                        success : function(json) {
	 	                    var info1=json.data;
	 	                    $.each(info1, function(index, element) {
	                        var info = element.jsonString;
	                        $.each(info1, function(index, element) {
	                        });
	                        $('#tiperiod1').append('<option value="'+element.subid+'">'+element.subname+'</option>')
	                         $('#tiperiod2').append('<option value="'+element.subid+'">'+element.subname+'</option>')
	                          $('#tiperiod3').append('<option value="'+element.subid+'">'+element.subname+'</option>')
	                           $('#tiperiod4').append('<option value="'+element.subid+'">'+element.subname+'</option>')
	                            $('#tiperiod5').append('<option value="'+element.subid+'">'+element.subname+'</option>')
	                             $('#tiperiod6').append('<option value="'+element.subid+'">'+element.subname+'</option>')
	                              $('#tiperiod7').append('<option value="'+element.subid+'">'+element.subname+'</option>')
	                               $('#tiperiod8').append('<option value="'+element.subid+'">'+element.subname+'</option>')
	                       });
	                        },
	                        async: false,
	                        global: false,
	                        error: function () {
	                        	$('#tiperiod1').append('<option value="'+0+'">Unknown value</option>')
	                        	$('#tiperiod2').append('<option value="'+0+'">Unknown value</option>')
	                        	$('#tiperiod3').append('<option value="'+0+'">Unknown value</option>')
	                        	$('#tiperiod4').append('<option value="'+0+'">Unknown value</option>')
	                        	$('#tiperiod5').append('<option value="'+0+'">Unknown value</option>')
	                        	$('#tiperiod6').append('<option value="'+0+'">Unknown value</option>')
	                        	$('#tiperiod7').append('<option value="'+0+'">Unknown value</option>')
	                        	$('#tiperiod8').append('<option value="'+0+'">Unknown value</option>')
	                        	               }
	                    });
	});

//add Time Table
function addtimetable()
{
	/*let sid=$("#tisession").val();
	let cid=$("#ticname").val();*/
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cid=$('#cscid').val();
	alert("sid ");
	alert("");
	alert("");
	let did=$("#tidays").val();
	let p1=$("#tiperiod1").val();
	let p2=$("#tiperiod2").val();
	let p3=$("#tiperiod3").val();
	let p4=$("#tiperiod4").val();
	let p5=$("#tiperiod5").val();
	let p6=$("#tiperiod6").val();
	let p7=$("#tiperiod7").val();
	let p8=$("#tiperiod8").val();
	let status1=$("#selectstatus").val();
	if(sid === 'null' || sid === '' || sid === null )
		{
		alert("Select session values");
		$('#tisession').addClass('green-border');
		$("#tisession").fadeIn("slow");
		return false;
		}
	else if(cid === 'null' || cid === '' || cid === null)
		{
		$('#tisession').removeClass('green-border');
		alert("Select Classes values");
		$('#ticname').addClass('green-border');
		$("#ticname").fadeIn("slow");
		return false;
		}
	else if(did === 'null' || did === '' || did === null)
		{
		$('#ticname').removeClass('green-border');
		alert("Select days values");
		$('#tidays').addClass('green-border');
		$("#tidays").fadeIn("slow");
		return false;
		}
	else if(p1 === 'null' || p1 === '' || p1 === null)
		{
		$('#tidays').removeClass('green-border');
		alert("Select proper subject");
		$('#tiperiod1').addClass('green-border');
		$("#tiperiod1").fadeIn("slow");
		return false;
		}
	else if(p2 === 'null' || p2 === '' || p2 === null)
	{
		$('#tiperiod1').removeClass('green-border');
	alert("Select proper subject");
	$('#tiperiod2').addClass('green-border');
	$("#tiperiod2").fadeIn("slow");
	return false;
	}
	else if(p3 === 'null' || p3 === '' || p3 === null)
	{
		$('#tiperiod2').removeClass('green-border');
	alert("Select proper subject");
	$('#tiperiod3').addClass('green-border');
	$("#tiperiod3").fadeIn("slow");
	return false;
	}
	else if(p4 === 'null' || p4 === '' || p4 === null)
	{
		$('#tiperiod3').removeClass('green-border');
	alert("Select proper subject");
	$('#tiperiod4').addClass('green-border');
	$("#tiperiod4").fadeIn("slow");
	return false;
	}
	else if(p5 === 'null' || p5 === '' || p5 === null)
	{
		$('#tiperiod4').removeClass('green-border');
	alert("Select proper subject");
	$('#tiperiod5').addClass('green-border');
	$("#tiperiod5").fadeIn("slow");
	return false;
	}
	else if(p6 === 'null' || p6 === '' || p6 === null)
	{
		$('#tiperiod5').removeClass('green-border');
	alert("Select proper subject");
	$('#tiperiod6').addClass('green-border');
	$("#tiperiod6").fadeIn("slow");
	return false;
	}
	else if(p7 === 'null' || p7 === '' || p7 === null)
	{
		$('#tiperiod6').removeClass('green-border');
	alert("Select proper subject");
	$('#tiperiod7').addClass('green-border');
	$("#tiperiod7").fadeIn("slow");
	return false;
	}
	else if(p8 === 'null' || p8 === '' || p8 === null)
	{
		$('#tiperiod7').removeClass('green-border');
	alert("Select proper subject");
	$('#tiperiod8').addClass('green-border');
	$("#tiperiod8").fadeIn("slow");
	return false;
	}
	else if(status1 === 'null' || status1 === '' || status1 === null)
	{
		$('#tiperiod8').removeClass('green-border');
	alert("Select proper subject");
	$('#selectstatus').addClass('green-border');
	$("#selectstatus").fadeIn("slow");
	return false;
	}
	else
		{
		$('#selectstatus').removeClass('green-border');
	$.ajax({
	       type:"POST",
	        url:"StaffAddPeriods",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&did="+did+"&p1="+p1+"&p2="+p2+"&p3="+p3+"&p4="+p4+"&p5="+p5+"&p6="+p6+"&p7="+p7+"&p8="+p8+"&status1="+status1+"&dbfacid="+dbfacid,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
		}
}

//first timetable
//update timetable
	$(document).ready(function(){
		$(".period1").click(function(){
	
  var p1 = $(this).attr('id');
  
  let sid=$(':hidden#sid').val();
  let sesname=$(':hidden#sesname').val();
		
	let cscid=$(':hidden#cscid').val();
	let csname=$(':hidden#cscname').val();
		
	var arr = [];
	let i=0;
  $('.checkbox:checked').each(function () {
      arr[i++] = $(this).val();
      
  });
    let length=arr.length;
   if(length === 'null' || length === '' || length===null || length == 0 || length>1)
	{
	alert("select proper row checkbox");
	return false;
	}
  var ttid=arr;


  var datastring="np1="+p1+"&nsid="+sid+"&nsesname="+sesname+"&ncscid="+cscid+"&ncsname="+csname+"&nttid="+ttid+"&sessid="+sid;
	$.ajax({
		type:"post",
		url:"staffupdateperiodpage.jsp",
		async: false,
		data: datastring,
		success:function(data){
		$(".content-wrapper").html(data);
		}
		});
});
});


//Back Time Table Page
$(document).ready(function(){
	  $("#timetableback").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "stafftimetablepage.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function updateperiod1()
{
	let ttid=$(':hidden#nttid').val();
	let sessid=$('#sessid').val();
	let dbfacid=$('#dbfacid').val();
	
	let usubj=$('#usubj').val();
	
	if(usubj=== 'null' || usubj === '' || usubj === null)
		{
		alert("select proper Subject Name");
		$('#usubj').addClass('green-border');
		}
	else 
		{
		$('#usubj').removeClass('green-border');
		
	   var dataString="period1="+usubj+"&ttid="+ttid+"&sessid="+sessid+"&dbfacid="+dbfacid;
	  $.ajax({
     type:"POST",
      url:"StaffUpdateTimetable",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
	 }
}

//second time table
//update period 2
$(document).ready(function(){
	$(".period2").click(function(){

var p2 = $(this).attr('id');

let sid=$(':hidden#sid').val();
let sesname=$(':hidden#sesname').val();
	
let cscid=$(':hidden#cscid').val();
let csname=$(':hidden#cscname').val();
	
var arr = [];
let i=0;
$('.checkbox:checked').each(function () {
  arr[i++] = $(this).val();
  
});
let length=arr.length;
if(length === 'null' || length === '' || length===null || length == 0 || length>1)
{
alert("select proper row checkbox");
return false;
}
var ttid=arr;


var datastring="np2="+p2+"&nsid="+sid+"&nsesname="+sesname+"&ncscid="+cscid+"&ncsname="+csname+"&nttid="+ttid+"&sessid="+sid;
$.ajax({
	type:"post",
	url:"staffupdateperiodpage2.jsp",
	async: false,
	data: datastring,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
});
});


function updateperiod2()
{
let ttid=$(':hidden#nttid').val();
let sessid=$('#sessid').val();
let dbfacid=$('#dbfacid').val();
let usubj=$('#usubj').val();

if(usubj=== 'null' || usubj === '' || usubj === null)
	{
	alert("select proper Subject Name");
	$('#usubj').addClass('green-border');
	}
else 
	{
	$('#usubj').removeClass('green-border');
	
 var dataString="period2="+usubj+"&ttid="+ttid+"&sessid="+sessid+"&dbfacid="+dbfacid;
$.ajax({
 type:"POST",
  url:"StaffUpdateTimetable2",
  async: false,
  data: dataString,
  success: function(data){
  $('.content-wrapper').html(data);
}
});
}
}

//Third time table
//update period 3
$(document).ready(function(){
	$(".period3").click(function(){

var p3 = $(this).attr('id');

let sid=$(':hidden#sid').val();
let sesname=$(':hidden#sesname').val();
	
let cscid=$(':hidden#cscid').val();
let csname=$(':hidden#cscname').val();
	
var arr = [];
let i=0;
$('.checkbox:checked').each(function () {
arr[i++] = $(this).val();

});
let length=arr.length;
if(length === 'null' || length === '' || length===null || length == 0 || length>1)
{
alert("select proper row checkbox");
return false;
}
var ttid=arr;


var datastring="np3="+p3+"&nsid="+sid+"&nsesname="+sesname+"&ncscid="+cscid+"&ncsname="+csname+"&nttid="+ttid+"&sessid="+sid;
$.ajax({
	type:"post",
	url:"staffupdateperiodpage3.jsp",
	async: false,
	data: datastring,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
});
});

function updateperiod3()
{
let ttid=$(':hidden#nttid').val();

let usubj=$('#usubj').val();
let sessid=$('#sessid').val();
let dbfacid=$('#dbfacid').val();
if(usubj=== 'null' || usubj === '' || usubj === null)
	{
	alert("select proper Subject Name");
	$('#usubj').addClass('green-border');
	}
else 
	{
	$('#usubj').removeClass('green-border');
	
var dataString="period3="+usubj+"&ttid="+ttid+"&sessid="+sessid+"&dbfacid="+dbfacid;
$.ajax({
type:"POST",
url:"StaffUpdateTimetable3",
async: false,
data: dataString,
success: function(data){
$('.content-wrapper').html(data);
}
});
}
}

//Fourth time table
//update period 4
$(document).ready(function(){
	$(".period4").click(function(){

var p4 = $(this).attr('id');

let sid=$(':hidden#sid').val();
let sesname=$(':hidden#sesname').val();
	
let cscid=$(':hidden#cscid').val();
let csname=$(':hidden#cscname').val();
	
var arr = [];
let i=0;
$('.checkbox:checked').each(function () {
arr[i++] = $(this).val();

});
let length=arr.length;
if(length === 'null' || length === '' || length===null || length == 0 || length>1)
{
alert("select proper row checkbox");
return false;
}
var ttid=arr;


var datastring="np4="+p4+"&nsid="+sid+"&nsesname="+sesname+"&ncscid="+cscid+"&ncsname="+csname+"&nttid="+ttid+"&sessid="+sid;
$.ajax({
	type:"post",
	url:"staffupdateperiodpage4.jsp",
	async: false,
	data: datastring,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
});
});

function updateperiod4()
{
let ttid=$(':hidden#nttid').val();
let sessid=$('#sessid').val();
let dbfacid=$('#dbfacid').val();
let usubj=$('#usubj').val();

if(usubj=== 'null' || usubj === '' || usubj === null)
	{
	alert("select proper Subject Name");
	$('#usubj').addClass('green-border');
	}
else 
	{
	$('#usubj').removeClass('green-border');
	
var dataString="period4="+usubj+"&ttid="+ttid+"&sessid="+sessid+"&dbfacid="+dbfacid;
$.ajax({
type:"POST",
url:"StaffUpdateTimetable4",
async: false,
data: dataString,
success: function(data){
$('.content-wrapper').html(data);
}
});
}
}

//Fifth time table
//update period 5
$(document).ready(function(){
	$(".period5").click(function(){

var p5 = $(this).attr('id');

let sid=$(':hidden#sid').val();
let sesname=$(':hidden#sesname').val();
	
let cscid=$(':hidden#cscid').val();
let csname=$(':hidden#cscname').val();
	
var arr = [];
let i=0;
$('.checkbox:checked').each(function () {
arr[i++] = $(this).val();

});
let length=arr.length;
if(length === 'null' || length === '' || length===null || length == 0 || length>1)
{
alert("select proper row checkbox");
return false;
}
var ttid=arr;


var datastring="np5="+p5+"&nsid="+sid+"&nsesname="+sesname+"&ncscid="+cscid+"&ncsname="+csname+"&nttid="+ttid+"&sessid="+sid;
$.ajax({
	type:"post",
	url:"staffupdateperiodpage5.jsp",
	async: false,
	data: datastring,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
});
});

function updateperiod5()
{
let ttid=$(':hidden#nttid').val();
let usubj=$('#usubj').val();
let sessid=$('#sessid').val();
let dbfacid=$('#dbfacid').val();
if(usubj=== 'null' || usubj === '' || usubj === null)
	{
	alert("select proper Subject Name");
	$('#usubj').addClass('green-border');
	}
	else
	{
	$('#usubj').removeClass('green-border');
	
var dataString="period5="+usubj+"&ttid="+ttid+"&sessid="+sessid+"&dbfacid="+dbfacid;
$.ajax({
type:"POST",
url:"StaffUpdateTimetable5",
async: false,
data: dataString,
success: function(data){
$('.content-wrapper').html(data);
}
});
}
}

//sixth time table
//update period 6
$(document).ready(function(){
	$(".period6").click(function(){

var p6 = $(this).attr('id');

let sid=$(':hidden#sid').val();
let sesname=$(':hidden#sesname').val();
	
let cscid=$(':hidden#cscid').val();
let csname=$(':hidden#cscname').val();
	
var arr = [];
let i=0;
$('.checkbox:checked').each(function () {
arr[i++] = $(this).val();

});
let length=arr.length;
if(length === 'null' || length === '' || length===null || length == 0 || length>1)
{
alert("select proper row checkbox");
return false;
}
var ttid=arr;
var datastring="np6="+p6+"&nsid="+sid+"&nsesname="+sesname+"&ncscid="+cscid+"&ncsname="+csname+"&nttid="+ttid+"&sessid="+sid;
$.ajax({
	type:"post",
	url:"staffupdateperiodpage6.jsp",
	async: false,
	data: datastring,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
});
});

function updateperiod6()
{
let ttid=$(':hidden#nttid').val();
let sessid=$('#sessid').val();
let dbfacid=$('#dbfacid').val();
let usubj=$('#usubj').val();
if(usubj=== 'null' || usubj === '' || usubj === null)
	{
	alert("select proper Subject Name");
	$('#usubj').addClass('green-border');
	}
	else
	{
	$('#usubj').removeClass('green-border');
	
var dataString="period6="+usubj+"&ttid="+ttid+"&sessid="+sessid+"&dbfacid="+dbfacid;
$.ajax({
type:"POST",
url:"StaffUpdateTimetable6",
async: false,
data: dataString,
success: function(data){
$('.content-wrapper').html(data);
}
});
}
}

//Seventh time table
//update period 7
$(document).ready(function(){
	$(".period7").click(function(){

var p7 = $(this).attr('id');

let sid=$(':hidden#sid').val();
let sesname=$(':hidden#sesname').val();
	
let cscid=$(':hidden#cscid').val();
let csname=$(':hidden#cscname').val();
	
var arr = [];
let i=0;
$('.checkbox:checked').each(function () {
arr[i++] = $(this).val();

});
let length=arr.length;
if(length === 'null' || length === '' || length===null || length == 0 || length>1)
{
alert("select proper row checkbox");
return false;
}
var ttid=arr;
var datastring="np7="+p7+"&nsid="+sid+"&nsesname="+sesname+"&ncscid="+cscid+"&ncsname="+csname+"&nttid="+ttid+"&sessid="+sid;
$.ajax({
	type:"post",
	url:"staffupdateperiodpage7.jsp",
	async: false,
	data: datastring,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
});
});

function updateperiod7()
{
let ttid=$(':hidden#nttid').val();
let sessid=$('#sessid').val();
let dbfacid=$('#dbfacid').val();
let usubj=$('#usubj').val();
if(usubj=== 'null' || usubj === '' || usubj === null)
	{
	alert("select proper Subject Name");
	$('#usubj').addClass('green-border');
	}
	else
	{
	$('#usubj').removeClass('green-border');
	
var dataString="period7="+usubj+"&ttid="+ttid+"&sessid="+sessid+"&dbfacid="+dbfacid;
$.ajax({
type:"POST",
url:"StaffUpdateTimetable7",
async: false,
data: dataString,
success: function(data){
$('.content-wrapper').html(data);
}
});
}
}

//Eighth time table
//update period 8
$(document).ready(function(){
	$(".period8").click(function(){
var p8 = $(this).attr('id');

let sid=$(':hidden#sid').val();
let sesname=$(':hidden#sesname').val();
	
let cscid=$(':hidden#cscid').val();
let csname=$(':hidden#cscname').val();
	
var arr = [];
let i=0;
$('.checkbox:checked').each(function () {
arr[i++] = $(this).val();

});
let length=arr.length;
if(length === 'null' || length === '' || length===null || length == 0 || length>1)
{
alert("select proper row checkbox");
return false;
}
var ttid=arr;
var datastring="np8="+p8+"&nsid="+sid+"&nsesname="+sesname+"&ncscid="+cscid+"&ncsname="+csname+"&nttid="+ttid+"&sessid="+sid;
$.ajax({
	type:"post",
	url:"staffupdateperiodpage8.jsp",
	async: false,
	data: datastring,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
});
});

function updateperiod8()
{
let ttid=$(':hidden#nttid').val();
let sessid=$('#sessid').val();
let dbfacid=$('#dbfacid').val();
let usubj=$('#usubj').val();
if(usubj=== 'null' || usubj === '' || usubj === null)
	{
	alert("select proper Subject Name");
	$('#usubj').addClass('green-border');
	}
	else
	{
	$('#usubj').removeClass('green-border');
	
var dataString="period8="+usubj+"&ttid="+ttid+"&sessid="+sessid+"&dbfacid="+dbfacid;
$.ajax({
type:"POST",
url:"StaffUpdateTimetable8",
async: false,
data: dataString,
success: function(data){
$('.content-wrapper').html(data);
}
});
}
}

//multiple delete values
$(document).ready(function() {
	let datastring;
	let sessid=$('#sid').val();
	let dbfacid=$('#dbfacid').val();
    $(".deltimetable").click(function(){
       let test = new Array();
        $("input[name='timecheck']:checked").each(function() {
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
     url:"StaffDeleteTimeTab",
     async: false,
     data: "values="+test+"&sessid="+sessid+"&dbfacid="+dbfacid,
     success: function(data){
      $('.content-wrapper').html(data);
}
 });
 }
    });
});

//your subject Time Table Page
$(document).ready(function(){
	  $("#yoursubtimetablepage").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "yoursubtimetablepage.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//time table stafftimetable page
function yoursubstafftimetable(cidvalue)
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=cidvalue;
	
		let status="active";
	    $.ajax({
	       type:"POST",
	        url:"yoursubtimetablepage.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&cname="+cname+"&status="+status+'&dbfacid='+dbfacid,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
}

//attsession page
$(document).ready(function(){
	  $("#attensess").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url: "staffattsession.jsp", async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//Add session  based attendance
//attsession page
$(document).ready(function(){
	  $("#staffaddatten").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffaddattendance.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//addattendance page data list out on header table
function clawistulist(sesidvalue)
{
	let tisessionid=$("#sessid").val();
	let cid=$("ticname").val();
	let cname=$("#ticname>option:selected").text();
	let atdate=$("#atdate").val();
	let sesname=$("#attsessionlist>option:selected").text();
	let dayid=sesidvalue;
	let status1="active";
	    $.ajax({
	       type:"POST",
	        url:"staffaddattendance.jsp",
	        async: false,
	        data: "sid="+tisessionid+"&cid="+cid+"&cname="+cname+"&atdate="
	        +atdate+"&sesname="+sesname+"&dayid="+dayid+"&status1="+status,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
	}

//days value display in timetablepage
$(document).ready(function() {
$('.addattenvalue').change(function (){
	$('#stuvalues').find('tr').remove();
	/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
	let attsid=$('#sessid').val();
	let attcid=$('#ticname').val();
	let status1="active";
	
	let data=attsid+attcid+status1
				$.ajax({
				     type: "GET",
	                        url: "GetSCBasedStulist?attsid="+attsid+"&attcid="+attcid+"&status1="+status1,
	                        dataType: 'json',
	                        success : function(json) {
	 	                    var info1=json.data;
	 	                    if(info1 == 0)
 	                	   {
 	                	  $('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
 	                	   }
 	                   else
 	                	   {
	 	                    let count=1;
	 	                    $.each(info1, function(index, element) {
	                        var info = element.jsonString;
	                        $.each(info1, function(index, element) {
	                        });
	                     
	                     $('#stuvalues').append('<tr><td>'+count+'</td><td><input type="checkbox" name="checkbox" value="'+element.stuid+'"/></td><td>'+element.regno+
	                    		 '</td><td id="stuname">'+element.stuname+'</td><td id="contactno">'+element.fathphone+'</td><td class="attendance"><select class="form-control selectvalue" name="selattend"><option value="present">Present</option><option value="absent">Absent</option></select></td></tr>')
	                     count++;
	                       });
 	                	   }
	                        },
	                        async: false,
	                        global: false,
	                        error: function () {
	                        	$('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
	                        	               }
	                    });
	});
});

//Add attendance details
function addattendancedetails()
{
	let sid=$('#sessid').val();
	let dbfacid=$('#dbfacid').val();
	let cid=$('#ticname').val();
	let atdate=$('#atdate').val();
	let attsession=$('#attsessionlist').val();
	let stustatus;
	let sturegno=[];
    let stuname=[];
    let fatherphone=[];
	 var stuid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	stuid.push($(this).val());
	    });

	    
	    var exclusions = $('.selectvalue').map(function () {
	        return this.value
	    }).get();
	    stustatus=exclusions;
	     
	    var items=[];
	    var items4=[];
	    var items5=[];
	  //Iterate all td's in second column
	  $('#stunamevalues tbody tr td:nth-child(3)').each( function(){
	     //add item to array
	     items.push( $(this).text() );       
	  });
	  sturegno=items;
	  $('#stunamevalues tbody tr td:nth-child(4)').each( function(){
		     //add item to array
		     items4.push( $(this).text() );       
		  });
	  stuname=items4;
	  
	  $('#stunamevalues tbody tr td:nth-child(5)').each( function(){
		     //add item to array
		     items5.push( $(this).text() );       
		  });
	  fatherphone=items5;
	  
    let length=stuid.length;
    if(sid === 'null' || sid === '' || sid === null || cid === 'null' || cid === '' || cid === null || atdate === 'null' || atdate === '' || atdate === null || attsession === 'null' || attsession === '' || attsession === null)
		{
		alert("Check these values Select these fields");
		$('#selcardbody').addClass('green-border');
		$("#selcardbody").fadeIn("slow");
		return false;
		}
    else if(length === 'null' || length === '' || length===null || length == 0)
    {
    	$('#selcardbody').removeClass('green-border');
    alert("select proper students into checkbox");
	$('#studenttable').addClass('green-border');
    return false;
    }
    else{
    	$('#selcardbody').removeClass('green-border');
    	$('#studenttable').removeClass('green-border');
	   var dataString="sid="+sid+"&cid="+cid+"&attsession="+attsession+"&stuid="+stuid+"&stustatus="+stustatus+"&sturegno="+sturegno+"&stuname="+stuname+
	   "&fatherphone="+fatherphone+"&atdate="+atdate+"&sessid="+sid+"&dbfacid="+dbfacid;
	  $.ajax({
       type:"POST",
        url:"StaffSessionBasAtten",
        async: false,
        data: dataString,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
    }
}

//class wise view attendance page
$(document).ready(function(){
	  $("#staffviewatten").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffclwviewatten.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//Class wise attendance view
$(document).ready(function() {
$('#attviewlist').click(function (){
	$('#stusessattlist').find('tr').remove();
	/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
	let attsid=$('#sessid').val();
	let attcid=$('#ticname').val();
	let atdate=$('#atdate').val();
	let data=attsid+attcid+atdate
					$.ajax({
							method:'POST',
	                        url: "ClassWiseAttenList?attsid="+attsid+"&attcid="+attcid+"&atdate="+atdate,
	                        dataType: 'json',
	                        success : function(json) {
	 	                    var info1=json.data;
	 	                    console.log(json);
	 	                    var jsonValue=[];
	 	                    $.each(info1,function(i,item){
	 	                    var data=[];
	 	                    data.push(item)
	 	                    data.push(item.regno);
	 	                    data.push(item.stuname);
	 	                   data.push(item.morning);
	 	                    data.push(item.afternoon);
	 	                   jsonValue.push(data);
	 	                  });
	 	                  
	 	                 $('#stunamevalues').dataTable({
	 	                    "bDestroy": true
	 	                }).fnDestroy();
	 	                 
	 	                 $('#stusessattlist').append(function() {
	 	                    $('#stunamevalues').DataTable( {
	 	                        data: jsonValue,
	 	                        columns: [
	 	                        	{title: 'Si. No.',
	 	                               render: function (data, type, row, meta) {
	 	                                    return meta.row + 1;
	 	                               }
	 	                            },
	 	                            { title: "REGNO" },
	 	                            { title: "STUNAME" },
	 	                           { title: "MORNING" },
	 	                            { title: "AFTERNOON" }  
	 	                        ],
	 	                   "bDestroy": true
	 	                    }).fnDestroy();
	 	                });
	 	                    },
	                        async: false,
	                        global: false,
	                        error: function () {
	                        	$('#stusessattlist').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
	                        	               }
	                    });
	});
});

//update class attendace
$(document).ready(function(){
	  $("#staffupdateattenses").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffupdateattesess.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});


//Day Session List updateattesess page
$(document).ready(function() {
$('#uasattsta').find('option').remove();
	/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/

				$.ajax({
				     method:'POST',
	                 url: "GetDaySessionList",
	                 dataType: 'json',
	                 success : function(json) {
	 	             var info1=json.data;
	 	                   var sessionlistval;
	 	                  sessionlistval = '<option value="">Select Any value</option>';
	 	                   $.each(info1, function(index, element) {
		                        var info = element.jsonString;
		                        $.each(info1, function(index, element) {
		                        	 });  	                  
		                        sessionlistval += '<option value="'+element.sasid+'">'+element.sattensess+'</option>';
	 	                  });
	 	                  $('#uasattsta').append(sessionlistval);
	                        },	                                          
	                        async: false,
	                        global: false,
	                        error: function () {
	                        	$('#uasattsta').append('<option value="">No Values</option>');
	                        	               }
	                    });
	});

//get student regno list based on updateattesess page
function getstulistbasattses(attensesid)
{
	let sid=$('#sessid').val();
	let cid=$('#uaclalist').val();
	let asdate=$('#atdate').val();
	let asid=attensesid;
	$(document).ready(function() {
		$('#uastureg').find('option').remove();
			/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
		
						$.ajax({
						     method: "POST",
			                  url: "GetStudentRegNo",
			                  data:{sessionid:sid,clasid:cid,asdate:asdate,asid:asid},
			                 dataType: 'json',
			                 success : function(json) {
			                var info1=json.data;
			 	          var sessionlistval;
			 	      sessionlistval = '<option value="">Select Any value</option>';
			 	    $.each(info1, function(index, element) {
				      var info = element.jsonString;
				       $.each(info1, function(index, element) {
				                });  	                  
				        sessionlistval += '<option value="'+element.stuid+'">'+element.sturegno+'</option>';
			 	         });
			 	        $('#uastureg').append(sessionlistval);
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        $('#uastureg').append('<option value="">No Values</option>');
			          }
			          });
			});
}

//get student name and attendance list based on regno updateattesess page
function getstunameatten(regno)
{
		$(document).ready(function() {
		$('#uastuname').find('input').remove();
		$('#uaoldattsta').find('input').remove();
		let sid=$('#sessid').val();
//		$("input[type='hidden']").remove();
		let sturegno=regno;
		
		let cid=$('#uaclalist').val();
		let asdate=$('#atdate').val();
		let asid=$('#uasattsta').val();
		$.ajax({
						method:'POST',
			            url: "GetStuValuBasedRegNo",
			            data:{sessionid:sid,clasid:cid,asdate:asdate,asid:asid,stuid:sturegno},
			              dataType: 'json',
			              success : function(json) {
			 	          var info1=json.data;
			 	         $.each(info1, function(index, element) {
				           $('#uastuname').append('<input class="form-control p-0" type="text" disabled="disabled" value="'+element.stuname+'"/>');
				 	       $('#uastuname').after('<input type="hidden" id="astidvalue" name="astidvalue" value="'+element.astid+'"/>');
				 	       $('#uaoldattsta').append('<input type="text" class="form-control p-0" disabled="disabled" value="'+element.attstatus+'"/>');
				          });
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        	   $('#uastuname').append('<input type="text" disabled="disabled" value="No Value"/>');
				 	       $('#uastuname').after('<input type="hidden" id="astidvalue" name="astidvalue" value="No Value"/>');
				 	       $('#uaoldattsta').append('<input type="text" disabled="disabled" value="No Value"/>');
			          }
			          });
			});
}

//update attendance session on updateattesess page
function updateattensess()
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cid=$('#uaclalist').val();
	let asdate=$('#atdate').val();
	let asid=$('#uasattsta').val();
	let sturegno=$('#uastureg').val();
	let astid=$(':hidden#astidvalue').val();
	let getastid=$('#astidvalue').val();
	let cuattenses=$('#curattensession').val();
	
	
	if(cid === 'null' || cid === '' || cid === null)
	{		
	alert("Select proper class");
	$('#uaclalist').addClass('green-border');
	}
	else if(asdate === 'null' || asdate === '' || asdate === null)
	{
	alert("Select date");
	$('#uaclalist').removeClass('green-border');
	$('#atdate').addClass('green-border');
	}
	else if(asid === 'null' || asid === '' || asid === null)
	{
	alert("Select Attendance status");
	$('#uaclalist').removeClass('green-border');
	$('#atdate').removeClass('green-border');
	$('#uasattsta').addClass('green-border');
	}
	else if(sturegno === 'null' || sturegno === '' || sturegno === null)
	{
	alert("Select Register No");
	$('#uaclalist').removeClass('green-border');
	$('#atdate').removeClass('green-border');
	$('#uasattsta').removeClass('green-border');
	$('#uastureg').addClass('green-border');
	}
	else if(cuattenses=== 'null' || cuattenses === '' || cuattenses === null)
	{
	alert("Select Current Attendance session");
	$('#uaclalist').removeClass('green-border');
	$('#atdate').removeClass('green-border');
	$('#uasattsta').removeClass('green-border');
	$('#uastureg').removeClass('green-border');
	$('#curattensession').addClass('green-border');
	}
	else{
		$('#uaclalist').removeClass('green-border');
		$('#atdate').removeClass('green-border');
		$('#uasattsta').removeClass('green-border');
		$('#uastureg').removeClass('green-border');
		$('#curattensession').removeClass('green-border');
		var dataString="astid="+astid+"&cuattenses="+cuattenses+"&sessid="+sessid+"&dbfacid="+dbfacid;
	  $.ajax({
       type:"POST",
        url:"StaffUpdateStuAttenSession?astid="+astid+"&cuattenses="+cuattenses+"&sessid="+sessid+"&dbfacid="+dbfacid,
        async: false,
        data: dataString,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
    }
}

//Send Sms Attendance session sendsmsattensession page
$(document).ready(function(){
	  $("#staffsendsmsattensession").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffsendsmsattensession.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

function sendsmsattensession(sesionid)
{
$(document).ready(function() {
	let sid=$('#sessid').val();
	let cid=$('#uaclalist').val();
	let asdate=$('#atdate').val();
	let asid=$('#uasattsta').val();
		$('#stuvalues').find('tr').remove();
			/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
		$.ajax({
		     method: "POST",
                   url: "StaffStuAbSessionList",
                   data:{sid:sid,cid:cid,asdate:asdate,asid:asid},
                   dataType: 'json',
                   success : function(json) {
                    var info1=json.data;
                    if(info1 == 0)
            	   {
            	  $('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
            	   }
               else
            	   {
                    let count=1;
                    $.each(info1, function(index, element) {
                   var info = element.jsonString;
                   $.each(info1, function(index, element) {
                   });
                  $('#stuvalues').append('<tr><td>'+count+'</td><td><input type="checkbox" name="checkbox" value="'+element.stuid+'"/></td><td>'+element.regno+
               		 '</td><td id="stuname">'+element.stuname+'</td><td id="contactno">'+element.fatherphone+'</td><td id="astid" style="display:none;">'+element.astid+'</td><td>'+element.attstatus+'</td></tr>')
                count++;
                  });
            	   }
                   },
                   async: false,
                   global: false,
                   error: function () {
                   	$('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
                   	               }
               });
		});
}

//send SMS attendance session
function staffsendsmstoattensession()
{
	 let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let sid=$('#sessid').val();
	let cid=$('#uaclalist').val();
	let atdate=$('#atdate').val();
	let attsession=$("#uasattsta>option:selected").text();
	/*let attsession=$('#uasattsta').val();*/
	let stustatus;
	let sturegno=[];
    let stuname=[];
    let fatherphone=[];
    let astid=[];
	 	var stuid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	stuid.push($(this).val());
	    });
	    var items=[];
	    var items4=[];
	    var items5=[];
	    var items6=[];
	  //Iterate all td's in second column
	  $('#stunamevalues tbody tr td:nth-child(3)').each( function(){
	     //add item to array
	     items.push( $(this).text() );       
	  });
	  sturegno=items;
	  $('#stunamevalues tbody tr td:nth-child(4)').each( function(){
		     //add item to array
		     items4.push( $(this).text() );       
		  });
	  stuname=items4;
	  $('#stunamevalues tbody tr td:nth-child(5)').each( function(){
		     //add item to array
		     items5.push( $(this).text() );       
		  });
	  fatherphone=items5;	  
	  $('#stunamevalues tbody tr td:nth-child(6)').each( function(){
		     //add item to array
		     items6.push( $(this).text() );       
		  });
	  astid=items6;
    let length=stuid.length;
    if(sid === 'null' || sid === '' || sid === null || cid === 'null' || cid === '' || cid === null || atdate === 'null' || atdate === '' || atdate === null || attsession === 'null' || attsession === '' || attsession === null)
		{
		alert("Check these values Select these fields");
		$('#selcardbody').addClass('green-border');
		$("#selcardbody").fadeIn("slow");
		return false;
		}
    else if(length === 'null' || length === '' || length===null || length == 0)
    {
    	$('#selcardbody').removeClass('green-border');
    alert("select proper students into checkbox");
	$('#studenttable').addClass('green-border');
    return false;
    }
    else{
    	$('#selcardbody').removeClass('green-border');
    	$('#studenttable').removeClass('green-border');
    	let datastring="sid="+sid+"&cid="+cid+"&attsession="+attsession+"&stuid="+stuid+"&stustatus="+stustatus+"&sturegno="+sturegno+"&stuname="+stuname+"&fatherphone="+fatherphone+"&atdate="+atdate+"&astid="+astid;
    	$.ajax({
		type:"POST",
        url:"StaffTextinggoSession?sid="+sid+"&cid="+cid+"&attsession="+attsession+"&stuid="+stuid+"&stustatus="+stustatus+"&sturegno="+sturegno+"&stuname="+stuname+"&fatherphone="+fatherphone+"&atdate="+atdate+"&astid="+astid+"&sessid="+sessid+"&dbfacid="+dbfacid,
        data:datastring,
        async: false,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
    }
}

//add day based attendace
$(document).ready(function(){
	  $("#staffdbaddatten").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffdaybasedaddattendance.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

$(document).ready(function() {
	$('#viewstulist').unbind("click").click(function (){
		$('#stuvalues').find('tr').remove();
		/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
		let attsid=$('#sessid').val();
		let attcid=$('#uaclalist').val();
		let status1="active";
		
		let data=attsid+attcid+status1
					$.ajax({
					     type: "GET",
		                        url: "GetSCBasedStulist?attsid="+attsid+"&attcid="+attcid+"&status1="+status1,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    if(info1 == 0)
	 	                	   {
	 	                	  $('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
	 	                	   }
	 	                   else
	 	                	   {
		 	                    let count=1;
		 	                    $.each(info1, function(index, element) {
		                        var info = element.jsonString;
		                        $.each(info1, function(index, element) {
		                        });
		                     
		                     $('#stuvalues').append('<tr><td>'+count+'</td><td><input type="checkbox" name="checkbox" value="'+element.stuid+'"/></td><td>'+element.regno+
		                    		 '</td><td id="stuname">'+element.stuname+'</td><td id="contactno">'+element.fathphone+'</td><td class="attendance"><select class="form-control selectvalue" name="selattend"><option value="present">Present</option><option value="absent">Absent</option></select></td></tr>')
		                     count++;
		                       });
	 	                	   }
		                        },
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
		                        	               }
		                    });
		});
	});

//Add day based details on daybasedaddattendance page
function daybasaddattendance()
{
	let sid=$('#sesid').val();
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let cid=$('#uaclalist').val();
	
	let atdate=$('#atdate').val();
	
	/*let attsession=$('#attsessionlist').val();*/
	let stustatus;
	let sturegno=[];
    let stuname=[];
    let fatherphone=[];
	 var stuid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	stuid.push($(this).val());
	    });

	    var exclusions = $('.selectvalue').map(function () {
	        return this.value
	    }).get();
	    stustatus=exclusions;
	    var items=[];
	    var items4=[];
	    var items5=[];
	  //Iterate all td's in second column
	  $('#stunamevalues tbody tr td:nth-child(3)').each( function(){
	     //add item to array
	     items.push( $(this).text() );       
	  });
	  sturegno=items;
	  $('#stunamevalues tbody tr td:nth-child(4)').each( function(){
		     //add item to array
		     items4.push( $(this).text() );       
		  });
	  stuname=items4;
	  $('#stunamevalues tbody tr td:nth-child(5)').each( function(){
		     //add item to array
		     items5.push( $(this).text() );       
		  });
	  fatherphone=items5;
	let length=stuid.length;
    if(sid === 'null' || sid === '' || sid === null || cid === 'null' || cid === '' || cid === null || atdate === 'null' || atdate === '' || atdate === null)
		{
		alert("Check these values Select these fields");
		$('#selcardbody').addClass('green-border');
		$("#selcardbody").fadeIn("slow");
		return false;
		}
    else if(length === 'null' || length === '' || length===null || length == 0)
    {
    	$('#selcardbody').removeClass('green-border');
    alert("select proper students into checkbox");
	$('#studenttable').addClass('green-border');
    return false;
    }
    else{
    	$('#selcardbody').removeClass('green-border');
    	$('#studenttable').removeClass('green-border');
	   var dataString="sid="+sid+"&cid="+cid+"&stuid="+stuid+"&stustatus="+stustatus+"&sturegno="+sturegno+"&stuname="+stuname+
	   "&fatherphone="+fatherphone+"&atdate="+atdate+"&sessid="+sessid+"&dbfacid="+dbfacid;
	  $.ajax({
       type:"POST",
        url:"StaffDayBasAtten",
        async: false,
        data: dataString,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
    }
}
//day based class wise view dbbasedclwviewatten page
$(document).ready(function(){
	  $("#staffdaybaclawise").unbind("click").click(function(e){
	  e.preventDefault();
	  e.stopPropagation();
	  let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffdbbasedclwviewatten.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//Class wise attendance view
$(document).ready(function() {
$('#dbstulist').click(function (){
	$('#dbstuattlist').find('tr').remove();
	/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
	let attsid=$('#sessid').val();
	let attcid=$('#uaclalist').val();
	let atdate=$('#atdate').val();
	let data=attsid+attcid+atdate
					$.ajax({
							method:'POST',
	                        url: "DayBasViewAttenList?attsid="+attsid+"&attcid="+attcid+"&atdate="+atdate,
	                        dataType: 'json',
	                        success : function(json) {
	 	                    var info1=json.data;
	 	                    console.log(json);
	 	                    var jsonValue=[];
	 	                    $.each(info1,function(i,item){
	 	                    var data=[];
	 	                    data.push(item)
	 	                    data.push(item.regno);
	 	                    data.push(item.stuname);
	 	                   data.push(item.daystatus);
	 	                    
	 	                   jsonValue.push(data);
	 	                  });
	 	                  
	 	                 $('#stunamevalues').dataTable({
	 	                    "bDestroy": true
	 	                }).fnDestroy();
	 	                 
	 	                 $('#dbstuattlist').append(function() {
	 	                    $('#stunamevalues').DataTable( {
	 	                        data: jsonValue,
	 	                        columns: [
	 	                        	{title: 'Si. No.',
	 	                             render: function (data, type, row, meta) {
	 	                             return meta.row + 1;
	 	                               }
	 	                            },
	 	                            {title: "REGNO" },
	 	                            {title: "STUNAME" },
	 	                            {title: "STATUS" }
	 	                            ],
	 	                   "bDestroy": true
	 	                    }).fnDestroy();
	 	                });
	 	                    },
	                        async: false,
	                        global: false,
	                        error: function () {
	                        	$('#dbstuattlist').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
	                        	               }
	                    });
	});
});

//Update Attendance dbupdateattesess page
$(document).ready(function(){
	  $("#staffdaybasupatten").unbind("click").click(function(e){
	  e.preventDefault();
	  e.stopPropagation();
	  let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffdbupdateattesess.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//get student regno list based on updateattesess page
function dbgetregno()
{
	let sid=$('#sessid').val();
	let cid=$('#uaclalist').val();
	let asdate=$('#atdate').val();
	$(document).ready(function() {
		$('#uastureg').find('option').remove();
						$.ajax({
						     method: "POST",
			                  url: "DBGetStudentRegNo",
			                  data:{sessionid:sid,clasid:cid,asdate:asdate},
			                 dataType: 'json',
			                 success : function(json) {
			                var info1=json.data;
			 	          var sessionlistval;
			 	      sessionlistval = '<option value="">Select Any value</option>';
			 	    $.each(info1, function(index, element) {
				      var info = element.jsonString;
				       $.each(info1, function(index, element) {
				                });  	                  
				        sessionlistval += '<option value="'+element.stuid+'">'+element.sturegno+'</option>';
			 	         });
			 	        $('#uastureg').append(sessionlistval);
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        $('#uastureg').append('<option value="">No Values</option>');
			          }
			          });
			});
}

//get student name and attendance list based on regno dbupdateattesess page
function dbgetstunameatten(regno)
{
		$(document).ready(function() {
		$('#uastuname').find('input').remove();
		$('#uaoldattsta').find('input').remove();
		
		let sturegno=regno;
		let sid=$('#sessid').val();
		let cid=$('#uaclalist').val();
		let asdate=$('#atdate').val();
		$.ajax({
						method:'POST',
			            url: "DBStuRegNoDetails",
			            data:{sessionid:sid,clasid:cid,asdate:asdate,stuid:sturegno},
			              dataType: 'json',
			              success : function(json) {
			 	          var info1=json.data;
			 	         $.each(info1, function(index, element) {
				           $('#uastuname').append('<input class="form-control p-0" type="text" disabled="disabled" value="'+element.stuname+'"/>');
				 	       $('#uastuname').after('<input type="hidden" id="adbidvalue" name="adbidvalue" value="'+element.adbid+'"/>');
				 	       $('#uaoldattsta').append('<input type="text" class="form-control p-0" disabled="disabled" value="'+element.dbstatus+'"/>');
				          });
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        	   $('#uastuname').append('<input type="text" disabled="disabled" value="No Value"/>');
				 	       $('#uastuname').after('<input type="hidden" id="adbidvalue" name="adbidvalue" value="No Value"/>');
				 	       $('#uaoldattsta').append('<input type="text" disabled="disabled" value="No Value"/>');
			          }
			          });
			});
}

//update attendance day based on dbupdateattesess page
function dbupdatedetails()
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let sid=$('#sessid').val();
	let cid=$('#uaclalist').val();
	let asdate=$('#atdate').val();
	let sturegno=$('#uastureg').val();
	let adbid=$(':hidden#adbidvalue').val();
	let getastid=$('#adbidvalue').val();
	let cuattenses=$('#curattensession').val();

	if(cid === 'null' || cid === '' || cid === null)
	{		
	alert("Select proper class");
	$('#uasession').removeClass('green-border');
	$('#uaclalist').addClass('green-border');
	}
	else if(asdate === 'null' || asdate === '' || asdate === null)
	{
	alert("Select date");
	$('#uasession').removeClass('green-border');
	$('#uaclalist').removeClass('green-border');
	$('#atdate').addClass('green-border');
	}
	else if(sturegno === 'null' || sturegno === '' || sturegno === null)
	{
	alert("Select Register No");
	$('#uasession').removeClass('green-border');
	$('#uaclalist').removeClass('green-border');
	$('#atdate').removeClass('green-border');
	$('#uasattsta').removeClass('green-border');
	$('#uastureg').addClass('green-border');
	}
	else if(cuattenses=== 'null' || cuattenses === '' || cuattenses === null)
	{
	alert("Select Current Attendance session");
	$('#uasession').removeClass('green-border');
	$('#uaclalist').removeClass('green-border');
	$('#atdate').removeClass('green-border');
	$('#uasattsta').removeClass('green-border');
	$('#uastureg').removeClass('green-border');
	$('#curattensession').addClass('green-border');
	}
	else{
		$('#uasession').removeClass('green-border');
		$('#uaclalist').removeClass('green-border');
		$('#atdate').removeClass('green-border');
		$('#uasattsta').removeClass('green-border');
		$('#uastureg').removeClass('green-border');
		$('#curattensession').removeClass('green-border');
		var dataString="adbid="+adbid+"&cuattenses="+cuattenses;
	  $.ajax({
       type:"POST",
        url:"StaffUpdateStuAttenDB?adbid="+adbid+"&cuattenses="+cuattenses+"&sessid="+sessid+"&dbfacid="+dbfacid,
        async: false,
        data: dataString,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
    }
}

//Send Sms Attendance session sendsmsattensession page
$(document).ready(function(){
	  $("#staffdbsendsms").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffsendsmsdbatten.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//send sms to absent student sendsmsdbatten page
function sendsmsdbbased()
{
$(document).ready(function() {
	let sid=$('#sessid').val();
	let cid=$('#uaclalist').val();
	let asdate=$('#atdate').val();
	$('#stuvalues').find('tr').remove();
				$.ajax({
		     method: "POST",
                   url: "DayBasedStuAbList",
                   data:{sid:sid,cid:cid,asdate:asdate},
                   dataType: 'json',
                   success : function(json) {
                    var info1=json.data;
                    if(info1 == 0)
            	   {
            	  $('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
            	   }
               else
            	   {
                    let count=1;
                    $.each(info1, function(index, element) {
                   var info = element.jsonString;
                   $.each(info1, function(index, element) {
                   });
                  $('#stuvalues').append('<tr><td>'+count+'</td><td><input type="checkbox" name="checkbox" value="'+element.stuid+'"/></td><td>'+element.regno+
               		 '</td><td id="stuname">'+element.stuname+'</td><td id="contactno">'+element.fatherphone+'</td><td id="adbid" style="display:none;">'+element.adbid+'</td><td>'+element.attstatus+'</td></tr>')
                count++;
                  });
            	   }
                   },
                   async: false,
                   global: false,
                   error: function () {
                   	$('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
                   	               }
               });
		});
}

//send SMS attendance session
function sendsmstodaybas()
{
	let sessid=$('#sesid').val();
	let dbfacid=$('#dbfacid').val();
	let sid=$('#sessid').val();
	let cid=$('#uaclalist').val();
	let atdate=$('#atdate').val();
	let stustatus;
	let sturegno=[];
    let stuname=[];
    let fatherphone=[];
    let adbid=[];
	 	var stuid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	stuid.push($(this).val());
	    });
	    var items=[];
	    var items4=[];
	    var items5=[];
	    var items6=[];
	  //Iterate all td's in second column
	  $('#stunamevalues tbody tr td:nth-child(3)').each( function(){
	     //add item to array
	     items.push( $(this).text() );       
	  });
	  sturegno=items;
	  $('#stunamevalues tbody tr td:nth-child(4)').each( function(){
		     //add item to array
		     items4.push( $(this).text() );       
		  });
	  stuname=items4;
	  $('#stunamevalues tbody tr td:nth-child(5)').each( function(){
		     //add item to array
		     items5.push( $(this).text() );       
		  });
	  fatherphone=items5;	  
	  $('#stunamevalues tbody tr td:nth-child(6)').each( function(){
		     //add item to array
		     items6.push( $(this).text() );       
		  });
	  adbid=items6;
    let length=stuid.length;
    if(sid === 'null' || sid === '' || sid === null || cid === 'null' || cid === '' || cid === null || atdate === 'null' || atdate === '' || atdate === null)
		{
		alert("Check these values Select these fields");
		$('#selcardbody').addClass('green-border');
		$("#selcardbody").fadeIn("slow");
		return false;
		}
    else if(length === 'null' || length === '' || length===null || length == 0)
    {
    	$('#selcardbody').removeClass('green-border');
    alert("select proper students into checkbox");
	$('#studenttable').addClass('green-border');
    return false;
    }
    else{
    	$('#selcardbody').removeClass('green-border');
    	$('#studenttable').removeClass('green-border');
    	let datastring="sid="+sid+"&cid="+cid+"&stuid="+stuid+"&stustatus="+stustatus+"&sturegno="+sturegno+"&stuname="+stuname+"&fatherphone="+fatherphone+"&atdate="+atdate+"&adbid="+adbid+"&sessid="+sessid+"&dbfacid="+dbfacid;
    	$.ajax({
		type:"POST",
        url:"StaffTextinggoDB?sid="+sid+"&cid="+cid+"&stuid="+stuid+"&stustatus="+stustatus+"&sturegno="+sturegno+"&stuname="+stuname+"&fatherphone="+fatherphone+"&atdate="+atdate+"&adbid="+adbid+"&sessid="+sessid+"&dbfacid="+dbfacid,
        data:datastring,
        async: false,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
    }
}

//calendar event page display
$(document).ready(function(){
    $.ajax({
    	type:"GET",
    	url: "calendar.jsp",
        async: false,
    	success: function(result){
        	 $('#calendarvaluepresent').html(result);
    }
});
});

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

//Class wise total count
$(document).ready(function(){
	  $("#clawitotcount").unbind("click").click(function(e){
	  e.preventDefault();
	  e.stopPropagation();
	  let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffattenclabacountpage.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});



//time table stafftimetable page
function staffattendancereport(cidvalue)
{
	let dategetone=$('#atdateone').val();
    let dategettwo=$('#atdatetwo').val();
	let sessid=$('#sesid').val();
	let sname=$("#sesvalue").val();
	let dbfacid=$('#dbfacid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=cidvalue;
	
		   $.ajax({
	       type:"POST",
	        url:"staffattenclabacountpage.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&sesname="+sname+"&cname="+cname+"&dbfacid="+dbfacid+"&dategetone="+dategetone+"&dategettwo="+dategettwo,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
}


//Class wise total count
$(document).ready(function(){
	  $("#stuidwitotcount").unbind("click").click(function(e){
	  e.preventDefault();
	  e.stopPropagation();
	  let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffattenstuidbacountpage.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});


$(document).ready(function(){
	$('#acclassvalue').change(function (){
		$('#acstudentvalue').find('option').remove();
		$('#acstudentvalue').append('<option value="">Select Student');
		let sidvalue=$('#sesid').val();
		let classid=$('#acclassvalue').val();
	
					$.ajax({
					     type: "GET",
		                        url: "StuListBasedSidCid?sessionid="+sidvalue+"&classid="+classid,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    $.each(info1, function(index, element) {
		                        var info = element.jsonString;
		                        $.each(info1, function(index, element) {
		                        });
		                        $('#acstudentvalue').append('<option value="'+element.bfstuid+'">'+element.bfstuname+'</option>')
		                       });
		                        },
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#acstudentvalue').append('<option value="'+0+'">Unknown value</option>')
		                        }
					});
	});
});

function staffstuidattenreport(stuid)
{
	let dategetone=$('#atdateone').val();
    let dategettwo=$('#atdatetwo').val();
    let stuname=$("#acstudentvalue>option:selected").text();
	let sessid=$('#sesid').val();
	let sname=$("#sesvalue").val();
	let getstuid=stuid;
	let dbfacid=$('#dbfacid').val();
	let cname=$("#acclassvalue>option:selected").text();
	let cid=$('#acclassvalue').val();
	
		   $.ajax({
	       type:"POST",
	        url:"staffattenstuidbacountpage.jsp",
	        async: false,
	        data: "sessid="+sessid+"&cid="+cid+"&sesname="+sname+"&cname="+cname+"&dbfacid="+dbfacid+"&dategetone="+dategetone+"&dategettwo="+dategettwo+"&getstuid="+getstuid+"&stuname="+stuname,
	        success: function(data){
	        $('.content-wrapper').html(data);
	   }
	 });
	return true;
}

//Hour based atendance
$(document).ready(function(){
	  $("#staffaddattenhour").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffhouraddattendance.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

//get subject name on add attendance on hour based

/*$(document).ready(function() {
	$('#addattsublist').click(function (){
		$('#addattsublist').find('option').remove();
		$('#addattsublist').append('<option value="">Select Subject');
		let returnday;
		let sessid=$(':hidden#sessid').val();
		let attcid=$('#ticname').val();
		let dbfacid=$(':hidden#dbfacid').val();
		
	    $.ajax({
		     type: "GET",
                   url: "GetSubjectListSidCidBased?sessid="+sessid+"&attcid="+attcid+"&dbfacid="+dbfacid,
                   dataType: 'json',
                   success : function(json) {
                    var info1=json.data;
                    $.each(info1, function(index, element) {
                   var info = element.jsonString;
                   $.each(info1, function(index, element) {
                   });
                   $('#addattsublist').append('<option value="'+element.subjectid+'">'+element.subname+'</option>'
                		  
                   
                   )
                   
                  });
                   },
                   async: false,
                   global: false,
                   error: function () {
                   	$('#addattsublist').append('<option value="'+0+'">Unknown value</option>')
                   }
		});
	});
});*/
function getsubjectnameinfo()
{
	$(document).ready(function() {
		$('#addattsublist').find('option').remove();
		$('#addattsublist').append('<option value="">Select Subject');
		let sessid=$(':hidden#sessid').val();
		let attcid=$('#ticname').val();
		let dbfacid=$(':hidden#dbfacid').val();
		
		$.ajax({
		     type: "GET",
                  url: "GetSubjectListSidCidBased?sessid="+sessid+"&attcid="+attcid+"&dbfacid="+dbfacid,
                  dataType: 'json',
                  success : function(json) {
                   var info1=json.data;
                   $.each(info1, function(index, element) {
                  var info = element.jsonString;
                  $.each(info1, function(index, element) {
                  });
                  $('#addattsublist').append('<option value="'+element.subjectid+'">'+element.subname+'</option>'
               		  
                  
                  )
                  
                 });
                  },
                  async: false,
                  global: false,
                  error: function () {
                  	$('#addattsublist').append('<option value="'+0+'">Unknown value</option>')
                  }
		});
	return true;
	});
	
}
//get subject based hour list
function getsubbasedhour(subjectid)
{
	let sessid=$(':hidden#sessid').val();
	let attcid=$('#ticname').val();
	let dbfacid=$(':hidden#dbfacid').val();
	let atdate=$('#atdate').val();
	let returnday;
	let d=new Date(atdate);
    let day=d.getDay();
    if(day==0)
	{
	returnday="SUNDAY";
			}
else if(day==1)
	{
	returnday="MONDAY";
	}
else if(day==2)
{
returnday="TUESDAY";
}
else if(day==3)
{
returnday="WEDNESDAY";
}
else if(day==4)
{
returnday="THURSDAY";
}
else if(day==5)
{
returnday="FRIDAY";
}
else if(day==6)
{
returnday="SATURDAY";
}
else
	{
	
	returnday="Select date";
}
	let subid=subjectid;
	let getsubhour=$("#addattsublist>option:selected").text();
	
		
		$('#addattperilist').find('option').remove();
		/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
		
						$.ajax({
						     method: "POST",
			                  url: "GetPeriodListBasedonFacid",
			                  data:{sessid:sessid,attcid:attcid,asdate:atdate,dbfacid:dbfacid,dayvalue:returnday,subidvalue:subid},
			                 dataType: 'json',
			                 success : function(json) {
			                var info1=json.data;
			 	          var sessionlistval;
			 	      sessionlistval = '<option value="">Select Any value</option>';
			 	    $.each(info1, function(index, element) {
				      var info = element.jsonString;
				       $.each(info1, function(index, element) {
				                });  	                  
				        sessionlistval += '<option value="'+element.period+'">'+element.period+'</option>';
			 	         });
			 	   
			 	    $('#addattperilist').append(sessionlistval);
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        $('#addattperilist').append('<option value="">No Values</option>');
			          }
			          });
			
}

//hour based attendance
$(document).ready(function() {
$('#addattperilist').change(function (){
	$('#stuvalues').find('tr').remove();
	let sessid=$(':hidden#sessid').val();
	let attcid=$('#ticname').val();
	let dbfacid=$(':hidden#dbfacid').val();
	

	let status1="active";
	
	let data=sessid+attcid+status1
				$.ajax({
				     type: "GET",
	                        url: "GetSCBasedStulist?attsid="+sessid+"&attcid="+attcid+"&status1="+status1,
	                        dataType: 'json',
	                        success : function(json) {
	 	                    var info1=json.data;
	 	                    if(info1 == 0)
 	                	   {
 	                	  $('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
 	                	   }
 	                   else
 	                	   {
	 	                    let count=1;
	 	                    $.each(info1, function(index, element) {
	                        var info = element.jsonString;
	                        $.each(info1, function(index, element) {
	                        });
	                     
	                     $('#stuvalues').append('<tr><td>'+count+'</td><td><input type="checkbox" name="checkbox" value="'+element.stuid+'"/></td><td>'+element.regno+
	                    		 '</td><td id="stuname">'+element.stuname+'</td><td id="contactno">'+element.fathphone+'</td><td class="attendance"><select class="form-control selectvalue" name="selattend"><option value="present">Present</option><option value="absent">Absent</option></select></td></tr>')
	                     count++;
	                       });
 	                	   }
	                        },
	                        async: false,
	                        global: false,
	                        error: function () {
	                        	$('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
	                        	               }
	                    });
	});
});

//Add hour attendance details
function staffaddhouratten()
{
	let returnday;
	let sid=$(':hidden#sessid').val();
	let cid=$('#ticname').val();
	let atdate=$('#atdate').val();
	let subid=$('#addattsublist').val();
	let name=$("#addattsublist>option:selected").text();
	let subnamewihour=$("#addattperilist").val();
	let dbfacid=$(':hidden#dbfacid').val();
	let d=new Date(atdate);
    let day=d.getDay();
    if(day==0)
	{
	returnday="SUNDAY";
			}
else if(day==1)
	{
	returnday="MONDAY";
	}
else if(day==2)
{
returnday="TUESDAY";
}
else if(day==3)
{
returnday="WEDNESDAY";
}
else if(day==4)
{
returnday="THURSDAY";
}
else if(day==5)
{
returnday="FRIDAY";
}
else if(day==6)
{
returnday="SATURDAY";
}
else
	{
	
	returnday="Select date";
}
	let stustatus;
	let sturegno=[];
    let stuname=[];
    let fatherphone=[];
	 var stuid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	stuid.push($(this).val());
	    });

	    
	    var exclusions = $('.selectvalue').map(function () {
	        return this.value
	    }).get();
	    stustatus=exclusions;
	     
	    var items=[];
	    var items4=[];
	    var items5=[];
	  //Iterate all td's in second column
	  $('#stunamevalues tbody tr td:nth-child(3)').each( function(){
	     //add item to array
	     items.push( $(this).text() );       
	  });
	  sturegno=items;
	  $('#stunamevalues tbody tr td:nth-child(4)').each( function(){
		     //add item to array
		     items4.push( $(this).text() );       
		  });
	  stuname=items4;
	  
	  $('#stunamevalues tbody tr td:nth-child(5)').each( function(){
		     //add item to array
		     items5.push( $(this).text() );       
		  });
	  fatherphone=items5;
	  
    let length=stuid.length;
    if(sid === 'null' || sid === '' || sid === null || cid === 'null' || cid === '' || cid === null || atdate === 'null' || atdate === '' || atdate === null || subid === 'null' || subid === '' || subid === null)
		{
		alert("Check these values Select these fields");
		$('#selcardbody').addClass('green-border');
		$("#selcardbody").fadeIn("slow");
		return false;
		}
    else if(length === 'null' || length === '' || length===null || length == 0)
    {
    	$('#selcardbody').removeClass('green-border');
    alert("select proper students into checkbox");
	$('#studenttable').addClass('green-border');
    return false;
    }
    else{
    	$('#selcardbody').removeClass('green-border');
    	$('#studenttable').removeClass('green-border');
	   var dataString="sid="+sid+"&cid="+cid+"&dbfacid="+dbfacid+"&subid="+subid+"&subname="+name+"&subnamewihour="+subnamewihour+"&stuid="+stuid+"&stustatus="+stustatus+"&sturegno="+sturegno+"&stuname="+stuname+"&week="+returnday+
	   "&fatherphone="+fatherphone+"&atdate="+atdate;
	  $.ajax({
       type:"POST",
        url:"StaffAddAttendance",
        async: false,
        data: dataString,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
    }
}

//hour wise staff view attendance
//class wise view hour attendance page
$(document).ready(function(){
	  $("#staffhourviewatten").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffhourclwviewatten.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//view student list
//Class wise hour attendance view
$(document).ready(function() {
$('#hourattviewlist').click(function (){
	$('#stuattlistpage').find('tr').remove();
	/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
	let attsid=$(':hidden#sessid').val();
	let attcid=$('#ticname').val();
	let dbfacid=$(':hidden#dbfacid').val();
	let atdate=$('#atdate').val();
	let data=attsid+attcid+atdate
					$.ajax({
							method:'POST',
	                        url: "HourClassWiseAttenList?attsid="+attsid+"&attcid="+attcid+"&atdate="+atdate,
	                        dataType: 'json',
	                        success : function(json) {
	 	                    var info1=json.data;
	 	                    console.log(json);
	 	                    var jsonValue=[];
	 	                    $.each(info1,function(i,item){
	 	                    var data=[];
	 	                    data.push(item)
	 	                    data.push(item.regno);
	 	                    data.push(item.stuname);
	 	                   data.push(item.p1);
	 	                    data.push(item.p2);
	 	                   data.push(item.p3);
	 	                    data.push(item.p4);
	 	                   data.push(item.p5);
	 	                    data.push(item.p6);
	 	                   data.push(item.p7);
	 	                    data.push(item.p8);
	 	                    
	 	                   jsonValue.push(data);
	 	                  });
	 	                  
	 	                 $('#stunamevalues').dataTable({
	 	                    "bDestroy": true
	 	                }).fnDestroy();
	 	                 
	 	                 $('#stuattlistpage').append(function() {
	 	                    $('#stunamevalues').DataTable( {
	 	                        data: jsonValue,
	 	                        columns: [
	 	                        	{title: 'Si. No.',
	 	                               render: function (data, type, row, meta) {
	 	                                    return meta.row + 1;
	 	                               }
	 	                            },
	 	                            { title: "REGNO" },
	 	                            { title: "STUNAME" },
	 	                           { title: "P1" },
	 	                            { title: "P2" },  
	 	                           { title: "P3" },
	 	                            { title: "P4" },  
	 	                           { title: "P5" },
	 	                            { title: "P6" },  
	 	                           { title: "P7" },
	 	                            { title: "P8" },  
	 	                            
	 	                        ],
	 	                   "bDestroy": true
	 	                    }).fnDestroy();
	 	                });
	 	                    },
	                        async: false,
	                        global: false,
	                        error: function () {
	                        	$('#stuattlistpage').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
	                        	               }
	                    });
	});
});

//update atten hour staff
//update hour based class attendace
$(document).ready(function(){
	  $("#staffupdateattenhour").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffupdateattehour.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//get hour based value
$(document).ready(function() {
	$('#getsubhour').click(function (){
		$('#getsubhour').find('option').remove();
		$('#getsubhour').append('<option value="">Select Subject');
		let returnday;
		let attsid=$(':hidden#sessid').val();
		let attcid=$('#ticname').val();
		let dbfacid=$(':hidden#dbfacid').val();
		
		
		let atdate=$('#atdate').val();
		let d=new Date(atdate);
	    let day=d.getDay();
	    if(day==0)
		{
		returnday="SUNDAY";
				}
	else if(day==1)
		{
		returnday="MONDAY";
		}
	else if(day==2)
	{
	returnday="TUESDAY";
	}
	else if(day==3)
	{
	returnday="WEDNESDAY";
	}
	else if(day==4)
	{
	returnday="THURSDAY";
	}
	else if(day==5)
	{
	returnday="FRIDAY";
	}
	else if(day==6)
	{
	returnday="SATURDAY";
	}
	else
		{
		
		returnday="Select date";
	}
	    $.ajax({
		     type: "GET",
                   url: "GetSubHourListSidCidBased?attsid="+attsid+"&attcid="+attcid+"&day="+returnday,
                   dataType: 'json',
                   success : function(json) {
                    var info1=json.data;
                    $.each(info1, function(index, element) {
                   var info = element.jsonString;
                   $.each(info1, function(index, element) {
                   });
                   $('#getsubhour').append('<option value="'+element.p1+'">'+element.col1 +' '+element.subname1+'</option>'+
                		   '<option value="'+element.p2+'">'+element.col2 +' '+element.subname2+'</option>'+
                		   '<option value="'+element.p3+'">'+element.col3 +' '+element.subname3+'</option>'+
                		   '<option value="'+element.p4+'">'+element.col4 +' '+element.subname4+'</option>'+
                		   '<option value="'+element.p5+'">'+element.col5 +' '+element.subname5+'</option>'+
                		   '<option value="'+element.p6+'">'+element.col6 +' '+element.subname6+'</option>'+
                		   '<option value="'+element.p7+'">'+element.col7 +' '+element.subname7+'</option>'+
                		   '<option value="'+element.p8+'">'+element.col8 +' '+element.subname8+'</option>'
                		  
                   
                   )
                   
                  });
                   },
                   async: false,
                   global: false,
                   error: function () {
                   	$('#getsubhour').append('<option value="'+0+'">Unknown value</option>')
                   }
		});
	});
});

//hour based attendance
function getstudentinfo(period)
{
$(document).ready(function() {
/*$('#addattperilist').change(function (){*/
	//$('#stuvalues').find('tr').remove();
	$('#uastureg').find('option').remove();
	let sessid=$(':hidden#sessid').val();
	let attcid=$('#ticname').val();
	let dbfacid=$(':hidden#dbfacid').val();
	let subid=$('#addattsublist').val();
	let periodvalue=period;
	let status1="active";
	let atdate=$('#atdate').val();
	let data=sessid+attcid+status1
		$.ajax({
			method: "POST",
			url: "GetStudentRegNo",
			data:{sessionid:sessid,clasid:attcid,asdate:atdate},
			dataType: 'json',
			success : function(json) {
       var info1=json.data;
      var sessionlistval;
  sessionlistval = '<option value="">Select Any value</option>';
$.each(info1, function(index, element) {
 var info = element.jsonString;
  $.each(info1, function(index, element) {
           });  	                  
   sessionlistval += '<option value="'+element.stuid+'">'+element.sturegno+'</option>';
     });
/*$('#labelvalue').append('<label id="labelvalue">'+getsubhour+'</label>')    
$('#labelvalue').after('<input type="hidden" id="getsubid" value='+subid+'>');*/
$('#uastureg').append(sessionlistval);
   },	                                          
   async: false,
  global: false,
  error: function () {
$('#uastureg').append('<option value="">No Values</option>');
 }
 });

});


}

function gethourstaffstunameatten(regno)
{
	$('#aidvalue').find('input').remove();
	$('#uastuname').find('input').remove();
	$('#uaoldattsta').find('input').remove();
	
	$('input[type=hidden]:not(.otherfiles)').remove();
	let sturegno=regno;
	let returnday;
		
	let sid=$(':hidden#sessid').val();
	let cid=$('#ticname').val();
	let asdate=$('#atdate').val();
	//let subjectid=$('#getsubhour').val();
	//let perwisubname=$("#getsubhour>option:selected").text();
	
	let subhour=$('#addattperilist').val();
	
	let subjectid=$('#addattsublist').val();
	let d=new Date(asdate);
    let day=d.getDay();
    if(day==0)
	{
	returnday="SUNDAY";
			}
else if(day==1)
	{
	returnday="MONDAY";
	}
else if(day==2)
{
returnday="TUESDAY";
}
else if(day==3)
{
returnday="WEDNESDAY";
}
else if(day==4)
{
returnday="THURSDAY";
}
else if(day==5)
{
returnday="FRIDAY";
}
else if(day==6)
{
returnday="SATURDAY";
}
else
	{
	
	returnday="Select date";
}
	$.ajax({
					method:'POST',
		            url: "GetStaffHourStuValuBasedRegNo",
		            data:{sessionid:sid,clasid:cid,asdate:asdate,subjectid:subjectid,sturegno:sturegno,daystr:returnday,subhour:subhour},
		              dataType: 'json',
		              success : function(json) {
		 	          var info1=json.data;
		 	         $.each(info1, function(index, element) {
			           $('#uastuname').append('<input class="form-control p-0" type="text" disabled="disabled" value="'+element.stuname+'"/>');
			 	       $('#uastuname').after('<input type="hidden" id="aidvalue" name="aidvalue" value="'+element.aid+'"/>');
			 	       $('#uaoldattsta').append('<input type="text" class="form-control p-0" disabled="disabled" value="'+element.attstatus+'"/>');
			          });
		            },	                                          
		            async: false,
		           global: false,
		           error: function () {
		        	   $('#uastuname').append('<input type="text" disabled="disabled" value="No Value"/>');
			 	       $('#uastuname').after('<input type="hidden" id="aidvalue" name="aidvalue" value="No Value"/>');
			 	       $('#uaoldattsta').append('<input type="text" disabled="disabled" value="No Value"/>');
		          }
		          });
}

//update hour based attendance

function updatestaffattenhour()
{
	let sid=$(':hidden#sessid').val();
	let cid=$('#ticname').val();
	let asdate=$('#atdate').val();
	let facid=$(':hidden#dbfacid').val();
	let subhour=$('#addattperilist').val();
	let sturegno=$('#uastureg').val();
	let aid=$(':hidden#aidvalue').val();
	let cuattenses=$('#curattensession').val();
	
	if(sid === 'null' || sid === '' || sid === null)
	{		
	alert("Refresh your page session is not loaded");
	
	}
	else if(cid === 'null' || cid === '' || cid === null)
	{		
	alert("Select proper class");

	$('#ticname').addClass('green-border');
	}
	else if(asdate === 'null' || asdate === '' || asdate === null)
	{
	alert("Select date");
	$('#ticname').removeClass('green-border');
	$('#atdate').addClass('green-border');
	}
	else if(subhour === 'null' || subhour === '' || subhour === null)
	{
	alert("Select proper period");
	$('#ticname').removeClass('green-border');
	$('#atdate').removeClass('green-border');
	$('#addattperilist').addClass('green-border');
	}
	else if(sturegno === 'null' || sturegno === '' || sturegno === null)
	{
	alert("Select Register No");
	$('#ticname').removeClass('green-border');
	$('#atdate').removeClass('green-border');
	$('#addattperilist').removeClass('green-border');
	$('#uastureg').addClass('green-border');
	}
	else if(cuattenses=== 'null' || cuattenses === '' || cuattenses === null)
	{
	alert("Select Current Attendance session");
	$('#ticname').removeClass('green-border');
	$('#atdate').removeClass('green-border');
	$('#addattperilist').removeClass('green-border');
	$('#uastureg').removeClass('green-border');
	$('#curattensession').addClass('green-border');
	}
	else{
		$('#ticname').removeClass('green-border');
		$('#atdate').removeClass('green-border');
		$('#addattperilist').removeClass('green-border');
		$('#uastureg').removeClass('green-border');
		$('#curattensession').removeClass('green-border');
		var dataString="aid="+aid+"&cuattenses="+cuattenses;
	  $.ajax({
       type:"POST",
        url:"StaffUpdateStuAtten?aid="+aid+"&cuattenses="+cuattenses+"&acsession="+sid+"&facid="+facid,
        async: false,
        data: dataString,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
    }
}

//Send Sms Attendance hour sendsmshouratten page
$(document).ready(function(){
	  $("#staffsendsmshouratten").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sesid=$(':hidden#sesid').val();
		let attcid=$('#ticname').val();
		let dbfacid=$(':hidden#dbfacid').val();
$.ajax({url: "staffsendsmsattenhour.jsp?sessid="+sesid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//get student info
function getstulistbasatthour(subjectid)
{
	$('input[type=hidden]:not(.otherfiles)').remove();
	 let sid=$(':hidden#sessid').val();
		let cid=$('#ticname').val();
		let dbfacid=$(':hidden#dbfacid').val();
	let asdate=$('#atdate').val();
	let subid=subjectid;
	let getsubhour=$("#getsubhour>option:selected").text();
	
		
		$('#labelvalue').find('label').remove();
		//$('#getsubid').find('input').remove();
		$('#uastureg').find('option').remove();
		/*$("input[type='hidden']").remove();*/
			/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
		
						$.ajax({
						     method: "POST",
			                  url: "GetStudentRegNo",
			                  data:{sessionid:sid,clasid:cid,asdate:asdate},
			                 dataType: 'json',
			                 success : function(json) {
			                var info1=json.data;
			 	          var sessionlistval;
			 	      sessionlistval = '<option value="">Select Any value</option>';
			 	    $.each(info1, function(index, element) {
				      var info = element.jsonString;
				       $.each(info1, function(index, element) {
				                });  	                  
				        sessionlistval += '<option value="'+element.stuid+'">'+element.sturegno+'</option>';
			 	         });
			 	    $('#labelvalue').append('<label id="labelvalue">'+getsubhour+'</label>')    
			 	    $('#labelvalue').after('<input type="hidden" id="getsubid" value='+subid+'>');
			 	    $('#uastureg').append(sessionlistval);
			            },	                                          
			            async: false,
			           global: false,
			           error: function () {
			        $('#uastureg').append('<option value="">No Values</option>');
			          }
			          });
			
}
//get student details for send absent 
function sendsmsattenhour(sesionid)
{
$(document).ready(function() {

	let sid=$(':hidden#sessid').val();
	let cid=$('#ticname').val();
	let asdate=$('#atdate').val();
	let subhour=$('#labelvalue').text();
	let subjectid=$(':hidden#getsubid').val();
		$('#stuvalues').find('tr').remove();
			/*$('#stuvalues').append('<tr><td>No Records found</td></tr>');*/
		$.ajax({
		     method: "POST",
                   url: "StuAbHourList",
                   data:{sid:sid,cid:cid,asdate:asdate,subjectid:subjectid,subhour:subhour},
                   dataType: 'json',
                   success : function(json) {
                    var info1=json.data;
                    if(info1 == 0)
            	   {
            	  $('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
            	   }
               else
            	   {
                    let count=1;
                    $.each(info1, function(index, element) {
                   var info = element.jsonString;
                   $.each(info1, function(index, element) {
                   });
                  $('#stuvalues').append('<tr><td>'+count+'</td><td><input type="checkbox" name="checkbox" value="'+element.stuid+'"/></td><td>'+element.regno+
               		 '</td><td id="stuname">'+element.stuname+'</td><td id="contactno">'+element.fatherphone+'</td><td id="aid" style="display:none;">'+element.aid+'</td><td>'+element.attstatus+'</td></tr>')
                count++;
                  });
            	   }
                   },
                   async: false,
                   global: false,
                   error: function () {
                   	$('#stuvalues').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
                   	               }
               });
		});
}
//send SMS attendance hour
function staffsendsmstoattenhour()
{
	
	let sid=$(':hidden#sessid').val();
	let dbfacid=$(':hidden#dbfacid').val();
	let cid=$('#ticname').val();
	let atdate=$('#atdate').val();
	let cname=$("#ticname>option:selected").text();
	let subhour=$('#labelvalue').text();
	let subjectid=$(':hidden#getsubid').val();
	
	let stustatus;
	let sturegno=[];
    let stuname=[];
    let fatherphone=[];
    let aid=[];
	 	var stuid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	stuid.push($(this).val());
	    });
	    var items=[];
	    var items4=[];
	    var items5=[];
	    var items6=[];
	  //Iterate all td's in second column
	  $('#stunamevalues tbody tr td:nth-child(3)').each( function(){
	     //add item to array
	     items.push( $(this).text() );       
	  });
	  sturegno=items;
	  $('#stunamevalues tbody tr td:nth-child(4)').each( function(){
		     //add item to array
		     items4.push( $(this).text() );       
		  });
	  stuname=items4;
	  $('#stunamevalues tbody tr td:nth-child(5)').each( function(){
		     //add item to array
		     items5.push( $(this).text() );       
		  });
	  fatherphone=items5;	  
	  $('#stunamevalues tbody tr td:nth-child(6)').each( function(){
		     //add item to array
		     items6.push( $(this).text() );       
		  });
	  aid=items6;
    let length=stuid.length;
    if(sid === 'null' || sid === '' || sid === null || cid === 'null' || cid === '' || cid === null || atdate === 'null' || atdate === '' || atdate === null || subhour === 'null' || subhour === '' || subhour === null)
		{
		alert("Check these values Select these fields");
		$('#selcardbody').addClass('green-border');
		$("#selcardbody").fadeIn("slow");
		return false;
		}
    else if(length === 'null' || length === '' || length===null || length == 0)
    {
    	$('#selcardbody').removeClass('green-border');
    alert("select proper students into checkbox");
	$('#studenttable').addClass('green-border');
    return false;
    }
    else{
    	$('#selcardbody').removeClass('green-border');
    	$('#studenttable').removeClass('green-border');
    	let datastring="sid="+sid+"&dbfacid="+dbfacid+"&cid="+cid+"&subhour="+subhour+"&stuid="+stuid+"&stustatus="+stustatus+"&sturegno="+sturegno+"&stuname="+stuname+"&fatherphone="+fatherphone+"&atdate="+atdate+"&aid="+aid+"&cname="+cname;
    	$.ajax({
		type:"POST",
        url:"StaffTextingGo?sid="+sid+"&dbfacid="+dbfacid+"&cid="+cid+"&subhour="+subhour+"&stuid="+stuid+"&stustatus="+stustatus+"&sturegno="+sturegno+"&stuname="+stuname+"&fatherphone="+fatherphone+"&atdate="+atdate+"&aid="+aid+"&cname="+cname,
        data:datastring,
        async: false,
        success: function(data){
        $('.content-wrapper').html(data);
   }
 });
    }
}

//Class wise total count
$(document).ready(function(){
	  $("#hourclawitotcount").unbind("click").click(function(e){
	  e.preventDefault();
	  e.stopPropagation();
	  let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffclawatthourreport.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//table view of clawwiattsesreport page
$(document).ready(function() {
	$('#hourclawiattre').unbind("click").click(function (){
		
		let attgetcid=$('#ticname').val();
		let attgetsid=$(':hidden#sessid').val();
		let dbfacid=$(':hidden#dbfacid').val();
		let sessiongetname=$(":hidden#sesvalue").val();
	       let classgetname=$("#ticname>option:selected").text();	
	       let dategetone=$('#atdateone').val();
	       let dategettwo=$('#atdatetwo').val();
	       let subjectid=$('#hbasubname').val();
			let subjectname=$('#hbasubname>option:selected').text();
					$.ajax({
						        type:"POST",
						        url:"staffclawatthourreport.jsp",
						        async: false,
data: "attgetsid="+attgetsid+"&attgetcid="+attgetcid+"&sessiongetname="+sessiongetname+"&classgetname="+classgetname+"&dategetone="+dategetone+"&dategettwo="+dategettwo+"&sessid="+attgetsid+"&dbfacid="+dbfacid+"&subjectid="+subjectid+"&subname="+subjectname,
						        success: function(data){
						        $('.content-wrapper').html(data);
						   }
						 });
						return true;
    });
});


//Class wise total count
$(document).ready(function(){
	  $("#tothourclawitotcount").unbind("click").click(function(e){
	  e.preventDefault();
	  e.stopPropagation();
	  let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffclawtotatthourreport.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//table view of clawwiattsesreport page
$(document).ready(function() {
	$('#tothourclawiattre').unbind("click").click(function (){
		
		let attgetcid=$('#ticname').val();
		let attgetsid=$(':hidden#sessid').val();
		let dbfacid=$(':hidden#dbfacid').val();
		let sessiongetname=$(":hidden#sesvalue").val();
	       let classgetname=$("#ticname>option:selected").text();	
	       let dategetone=$('#atdateone').val();
	       let dategettwo=$('#atdatetwo').val();
	       let subjectid=$('#hbasubname').val();
			let subjectname=$('#hbasubname>option:selected').text();
					$.ajax({
						        type:"POST",
						        url:"staffclawtotatthourreport.jsp",
						        async: false,
data: "attgetsid="+attgetsid+"&attgetcid="+attgetcid+"&sessiongetname="+sessiongetname+"&classgetname="+classgetname+"&dategetone="+dategetone+"&dategettwo="+dategettwo+"&sessid="+attgetsid+"&dbfacid="+dbfacid+"&subjectid="+subjectid+"&subname="+subjectname,
						        success: function(data){
						        $('.content-wrapper').html(data);
						   }
						 });
						return true;
    });
});

//class wise and student wise hour based attendance report
$(document).ready(function(){
	  $("#staffattenhourstuidreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "staffclawstuwiatthourreport.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//student balance fee pay page sid based class list
$(document).ready(function(){
	$('#totticname').change(function (){
		$('#bfstuname').find('option').remove();
		$('#bfstuname').append('<option value="">Select student');
		let attgetsid=$(':hidden#sessid').val();
		let classid=$('#totticname').val();
	
					$.ajax({
					     type: "GET",
		                        url: "StuListBasedSidCid?sessionid="+attgetsid+"&classid="+classid,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    $.each(info1, function(index, element) {
		                        var info = element.jsonString;
		                        $.each(info1, function(index, element) {
		                        });
		                        $('#bfstuname').append('<option value="'+element.bfstuid+'">'+element.bfstuname+'</option>')
		                       });
		                        },
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#bfstuname').append('<option value="'+0+'">Unknown value</option>')
		                        }
					});
	});
});

//table view of clawstuwiatthourreport page
$(document).ready(function() {
	$('#staffclaandstuwiatthourre').unbind("click").click(function (){
		let attgetsid=$(':hidden#sessid').val();
		let attgetcid=$('#totticname').val();
		let sessiongetname=$(":hidden#sesvalue").val();
		let dbfacid=$(':hidden#dbfacid').val();
		let subjectid=$('#hbasubname').val();
		let subjectname=$('#hbasubname>option:selected').text();
		
	       let classgetname=$("#totticname>option:selected").text();	
	       let stuid=$('#bfstuname').val();
	       let stugetname=$("#bfstuname>option:selected").text();	
	       let dategetone=$('#atdateone').val();
	       let dategettwo=$('#atdatetwo').val();
					$.ajax({
						        type:"POST",
						        url:"staffclawstuwiatthourreport.jsp",
						        async: false,
						        data: "attgetsid="+attgetsid+"&attgetcid="+attgetcid+"&sessiongetname="+sessiongetname+"&classgetname="+classgetname+"&stuid="+stuid+"&stugetname="+stugetname+"&dategetone="+dategetone+"&dategettwo="+dategettwo+"&sessid="+attgetsid+"&dbfacid="+dbfacid+"&subjectid="+subjectid+"&subname="+subjectname,
						        success: function(data){
						        $('.content-wrapper').html(data);
						   }
						 });
						return true;
		                   
		});
	});

//class wise and student wise hour based attendance report
$(document).ready(function(){
	  $("#stafftotattenhourstuidreport").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
	    let sessid=$('#sesid').val();
		let dbfacid=$('#dbfacid').val();
$.ajax({url: "stafftotclawstuwiatthourreport.jsp?sessid="+sessid+"&dbfacid="+dbfacid, async: false, success: function(result){
  $(".content-wrapper").html(result);
}});
});
});

//table view of clawstuwiatthourreport page
$(document).ready(function() {
	$('#stafftotclaandstuwiatthourre').unbind("click").click(function (){
		let attgetsid=$(':hidden#sessid').val();
		let attgetcid=$('#totticname').val();
		let sessiongetname=$(":hidden#sesvalue").val();
		let dbfacid=$(':hidden#dbfacid').val();
		let subjectid=$('#hbasubname').val();
		let subjectname=$('#hbasubname>option:selected').text();
	       let classgetname=$("#totticname>option:selected").text();	
	       let stuid=$('#bfstuname').val();
	       let stugetname=$("#bfstuname>option:selected").text();	
	       let dategetone=$('#atdateone').val();
	       let dategettwo=$('#atdatetwo').val();
					$.ajax({
						        type:"POST",
						        url:"stafftotclawstuwiatthourreport.jsp",
						        async: false,
data: "attgetsid="+attgetsid+"&attgetcid="+attgetcid+"&sessiongetname="+sessiongetname+"&classgetname="+classgetname+"&stuid="+stuid+"&stugetname="+stugetname+"&dategetone="+dategetone+"&dategettwo="+dategettwo+"&sessid="+attgetsid+"&dbfacid="+dbfacid+"&subjectid="+subjectid+"&subname="+subjectname,
						        success: function(data){
						        $('.content-wrapper').html(data);
						   }
						 });
						return true;
		                   
		});
	});

// rough work





//student balance fee pay page sid based class list
function getsubname()
{
$(document).ready(function(){
	//$('.getsubname').change(function (){
		$('#hbasubname').find('option').remove();
		$('#hbasubname').append('<option value="">Select student');
		let attgetsid=$(':hidden#sessid').val();
		let classid=$('#totticname').val();
		let dbfacid=$(':hidden#dbfacid').val();
					$.ajax({
					     type: "GET",
		                        url: "SubListBasedSidCidFacid?sessionid="+attgetsid+"&classid="+classid+"&facid="+dbfacid,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    $.each(info1, function(index, element) {
		                        var info = element.jsonString;
		                        $.each(info1, function(index, element) {
		                        });
		                        $('#hbasubname').append('<option value="'+element.hbasubid+'">'+element.hbasubname+'</option>')
		                       });
		                        },
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#hbasubname').append('<option value="'+0+'">Unknown value</option>')
		                        }
					});
	});
/*});*/
}

function getsubnametotstu()
{
$(document).ready(function(){
	//$('.getsubname').change(function (){
		$('#hbasubname').find('option').remove();
		$('#hbasubname').append('<option value="">Select student');
		let attgetsid=$(':hidden#sessid').val();
		let classid=$('#ticname').val();
		let dbfacid=$(':hidden#dbfacid').val();
					$.ajax({
					     type: "GET",
		                        url: "SubListBasedSidCidFacid?sessionid="+attgetsid+"&classid="+classid+"&facid="+dbfacid,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    $.each(info1, function(index, element) {
		                        var info = element.jsonString;
		                        $.each(info1, function(index, element) {
		                        });
		                        $('#hbasubname').append('<option value="'+element.hbasubid+'">'+element.hbasubname+'</option>')
		                       });
		                        },
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#hbasubname').append('<option value="'+0+'">Unknown value</option>')
		                        }
					});
	});
/*});*/
}