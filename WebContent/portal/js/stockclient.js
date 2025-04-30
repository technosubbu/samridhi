

/*$(document).ready(function(){*/
	$.ajax({
beforeSend: function () { 
         $('#loader').removeClass('hidden')
     }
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
	   
	   $(function () {
		   $('[data-toggle="tooltip"]').tooltip()
		 })
	   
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

$("td span:contains('active')").each(function () {
    $(this).html($(this).html().replace("active", "<span class='badge bg-success badge-pill'>active</span>"));
	});

$("td span:contains('present')").each(function () {
    $(this).html($(this).html().replace("present", "<span class='badge bg-success badge-pill'>present</span>"));
	});

$("td span:contains('debit')").each(function () {
    $(this).html($(this).html().replace("debit", "<span class='badge bg-danger badge-pill'>debit</span>"));
	});

$("td span:contains('credit')").each(function () {
    $(this).html($(this).html().replace("credit", "<span class='badge bg-success badge-pill'>credit</span>"));
	});

$("td span:contains('created')").each(function () {
    $(this).html($(this).html().replace("created", "<span class='badge bg-secondary badge-pill'>created</span>"));
	});

$("td span:contains('generated')").each(function () {
    $(this).html($(this).html().replace("generated", "<span class='badge bg-info badge-pill'>generated</span>"));
	});

$("td span:contains('inactive')").each(function () {
    $(this).html($(this).html().replace("inactive", "<span class='badge bg-danger badge-pill'>inactive</span>"));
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


$(document).ready(function(){
	  $("#stockcategory").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"stockcategory.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// Add Sub category into db
function addcategory()
{
 let catgoryname=$('#cate').val();
 let catstatus='active';       
 if(catgoryname === 'null' || catgoryname === '' || catgoryname === null || catgoryname===0)
		{
		alert("Check these fields");
		$('#cate').addClass('green-borderes');
		return false;
		}
 else{
	$('#cate').removeClass('green-borderes');
     var dataString="category="+catgoryname+"&catstatus="+catstatus;
      $.ajax({
      type:"POST",
      url:"AddStockCategory",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
 }
}

// update sub category details fetch
$(document).ready(function(){
	$(".editstockcate").click(function(){
	var scatid=$(this).attr('id'); 
	$.ajax({
	url:"stockcategory.jsp?scatid="+scatid,
	type:"post",
	data:"scatid="+scatid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// update category details
function updatestockcategory()
{
	let scatid=$(':hidden#udepid').val();
	let newsubcate=$('#ucate').val();
		
		if(newsubcate === 'null' || newsubcate === '' || newsubcate === null)
		{
		  $('#ucate').addClass('green-borderes');
		  alert("Enter category details");
		}
		
		else if(scatid === 'null' || scatid === '' || scatid === null)
		{
		$('#ucate').removeClass('green-borderes');
		alert("Refresh the page");
		}
				
		else{
			$('#ucate').removeClass('green-borderes');
			
			   dataString1="scatid="+scatid+"&newsubcate="+newsubcate;
			   $.ajax({
		       type:"POST",
		       url:"UpdateStockCategoryDetails",
		       async: false,
		       data: dataString1,
		       success: function(data){
		       $('.content-wrapper').html(data);
		   }
		 });
		}
}

// single category delete
function deletestockcategory(id) {
    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    		$.ajax({
    		url:"DeleteStockCategory",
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
	  $("#stockitemlist").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"stockitemlist.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

// Add Sub category into db
function addstockitem()
{
	let catgoryid=$('#catgoryid').val();
  let subcate=$('#subcate').val();
  let description=$('#description').val();
  let selectstatus='active';
  
if(catgoryid === 'null' || catgoryid === '' || catgoryid === null || catgoryid===0)
		{
		alert("Check these values Select these fields");
		$('#catgoryid').addClass('green-borderes');
		return false;
		}

else if(subcate === 'null' || subcate === '' || subcate === null)
	{
	alert("Enter Sub Category Details");
	$('#subcate').addClass('green-borderes');
	$('#catgoryid').removeClass('green-borderes');
	return false;
	}
else if(description === 'null' || description === '' || description===null || description == 0)
{
	$('#subcate').removeClass('green-borderes');
	$('#catgoryid').removeClass('green-borderes');
alert("Enter description");
	$('#description').addClass('green-borderes');
return false;
}



else{
	  $('#selectstatus').removeClass('green-borderes');
	  $('#subcate').removeClass('green-borderes');
		$('#catgoryid').removeClass('green-borderes');
		$('#description').removeClass('green-borderes');

	   var dataString="catgoryid="+catgoryid+"&subcate="+subcate+"&description="+description+"&selectstatus="+selectstatus;
	  $.ajax({
   type:"POST",
    url:"AddStockItemList",
    async: false,
    data: dataString,
    success: function(data){
    $('.content-wrapper').html(data);
}
});
}
}

$(document).ready(function(){
	$(".editstockitem").click(function(){
	var scatid=$(this).attr('id'); 
	$.ajax({
	url:"stockitemlist.jsp?scatid="+scatid,
	type:"post",
	data:"scatid="+scatid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

// update Sub category details
function updatestockitemdetails()
{
	let scatid=$(':hidden#scatid').val();
	
	let newsubcate=$('#usubcate').val();
		
		if(newsubcate === 'null' || newsubcate === '' || newsubcate === null)
		{
				
		$('#usubcate').addClass('green-borderes');
		  alert("Enter new Item Name details");
	}
		else if(scatid === 'null' || scatid === '' || scatid === null)
		{
		$('#usubcate').removeClass('green-borderes');
		  alert("Refresh the page");
		}
			
		
		else{
			$('#usubcate').removeClass('green-borderes');
			
			  dataString1="scatid="+scatid+"&newsubcate="+newsubcate;
			  $.ajax({
		       type:"POST",
		        url:"UpdateStockItemListDetails",
		        async: false,
		        data: dataString1,
		            success: function(data){
		        	       $('.content-wrapper').html(data);
		   }
		 });
		}
}

function deletestockitem(id) {

    if (confirm("Are you sure?, Do you want to delete this item?")) {
    	var value=id;
    	
    		$.ajax({
    		url:"DeleteStockItemList",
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
	  $("#stockentry").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"stockentry.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addstockentry()
{
	$("#withoutlimit").hide();
	$("#withlimit").hide();
	$.ajax({
		
		url:"stockmoentry.jsp", async: false, success: function(result){
		$(".stockentryclass").html(result);
		}});
}

function changedatevalue()
{
	  if (confirm("Are you sure?, Do you want to change the date?")) {
			$('#curdatevalue').remove();
		  $('#changevaluetodate').after('<div class="form-group"><input type="date" class="form-control" id="curdatevalue" name="curdatevalue" value=""></div>');
		    }
	 return false;
}


function stockitemlistvalue(stockcatid)
{

let status="active";
	
		// $('#stuvalues').append('<tr><td>No Records found</td></tr>');
$(document).ready(function() {
	$('#getitemlist').find('option').remove();
					$.ajax({
								method: "GET",
		                        url: "CateBasedStockItemList?getcatid="+stockcatid+"&statusvalue="+status,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        console.log(info);
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.stoitemid+'">'+element.stoitemname+'</option>';
		 	                  });
		 	                  $('#getitemlist').append(sessionlistval);
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#getitemlist').append('<option value="">No Values</option>');
		                        	               }
		                    });
});
}
function getstockitembalance(catid)
{
	 $('#oldstock').val('');
	 let status="active";
	 $.ajax({
			method: "POST",
        url: "StockItemBalance?getcatid="+catid+"&statusvalue="+status,
        dataType: 'json',
        success : function(json) {
         var info1=json.data;
        var getvalue;
           $.each(info1, function(index, element) {
            var info = element.jsonString;
            $.each(info1, function(index, element) {
            	 });  	                  
            getvalue=element.stobalance;
            });
           $('#oldstock').val(getvalue);
        },	                                          
        async: false,
        global: false,
        error: function () {
        	$('#oldstock').append('Error');
        	               }
    });
}
function addstockopeningbalance()
{
	/* $(document).ready(function() { */
		   let itemlist=$('#itemlist').val();
		 let itemlistname=$("#itemlist>option:selected").text();
		 let obamount=$('#obamount').val();
		 
	      if(itemlist === 'null' || itemlist === '' || itemlist === null || itemlist===0)
	 	{
	 	alert("Select Proper Item in the list");
	 	$('#itemlist').addClass('green-borderes');
	 		return false;
	 	}
	      else if(obamount === 'null' || obamount === '' || obamount === null || obamount===0)
		 	{
		 	alert("Enter Proper total stock value");
		 	$('#obamount').addClass('green-borderes');
		 	$('#itemlist').removeClass('green-borderes');
		 		return false;
		 	}
	     
	      else{
	    	  $('#itemlist').removeClass('green-borderes');
	    	$('#obamount').removeClass('green-borderes');
					$.ajax({
						        type:"POST",
						        url:"UpdateStockItemcurrentStockValue",
						        async: false,
						        data: "itemlist="+itemlist+"&itemlistname="+itemlistname+"&amount="+obamount,
						        success: function(data){
						        $('.content-wrapper').html(data);
						   }
						 });
	      }
						return true;
		         /* }); */
}

function addlimitsettinginitemlist()
{
	$.ajax({url:"stockitemaddlimitfix.jsp", async: false, success: function(result){
		$("#insidestockitemlist").html(result);
		}});
}

function addstockitemlimit()
{
  var limitvalue=$('#limitvalue').val();
   var empid = [];
	    $.each($("input[name='checkbox']:checked"), function(){
	    	empid.push($(this).val());
	    });
		    
  let length=empid.length;
  
  if(empid === 'null' || empid === '' || empid === null|| empid===0)
		{
		alert("Check these values Select these fields");
		$('#studenttable').addClass('green-border');
		 
		$("#selcardbody").fadeIn("slow");
		return false;
		}
  
  else if(limitvalue === 'null' || limitvalue === '' || limitvalue === null)
	{
	alert("Enter proper limit value in KG");
	$('#limitvalue').addClass('green-border');
	$('#studenttable').removeClass('green-border');
	$("#selcardbody").fadeIn("slow");
	return false;
	}
  else if(length === 'null' || length === '' || length===null || length == 0)
  {
  	$('#selcardbody').removeClass('green-border');
  	$('#limitvalue').removeClass('green-border');
  alert("select proper Item into the concern checkbox");
	$('#studenttable').addClass('green-border');
  return false;
  }
  
  else{
  	$('#studenttable').removeClass('green-border');
  	$('#limitvalue').removeClass('green-border');
 
	   var dataString="empid="+empid+"&limitvalue="+limitvalue;
	  $.ajax({
     type:"POST",
      url:"AddStockLimittoItem",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
  }
}

function backtostockitemlimitadd()
{
	$.ajax({url:"stockitemlist.jsp", async: false, success: function(result){
		$(".content-wrapper").html(result);
		}});
}

function updatelimitsettinginitemlist()
{
	$.ajax({url:"stockitemupdatelimitfix.jsp", async: false, success: function(result){
		$("#insidestockitemlist").html(result);
		}});
}

$(document).ready(function(){
	$(".removeitemlimit").click(function(){
	var stitemid=$(this).attr('id'); 
	
	$.ajax({
	url:"stockitemupdatelimitfix.jsp?stitemid="+stitemid,
	type:"post",
	data:"stitemid="+stitemid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

function deletestockitemlimitsetted(id)
{
	if (confirm("Are you sure?, Do you want to delete this item?")) {
	    	var value=id;
	    		$.ajax({
	    		url:"DeleteLimitSettedStockItem",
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

function selectstockitemlimit(stockcatid)
{
	$("#withoutlimit").hide();
$("#withlimit").hide();
	// alert(stockcatid);
	$('#stockitemlimit').find('option').remove();
	
	let status="active";
	let cateid=$('#catgoryid').val();
	let datevalue=$('#curdatevalue').val();
if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#curdatevalue').addClass('green-border');
	alert("Click one the date field and change the date");
	return false;
	}
else if(cateid === 'null' || cateid === '' || cateid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').addClass('green-border');
	alert("Select the proper category id");
return false;
}
else
	{

$(document).ready(function() {
	// $('#photooftheitem').prepend('<img id="theImg" src="theImg.png" />')
	$('#itemphotolist').remove();
	$('.itemphotolist').remove();
					$.ajax({
								method: "GET",
		                        url: "ItemBasedStockLimit?getcatid="+stockcatid+"&statusvalue="+status,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                    var sessionlistval;
		 	                    var stockimage;
		 	                    var itemname;
		 	                    sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        console.log(info);
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                        sessionlistval += '<option value="'+element.stoliitid+'">'+element.stoitemlimit+'</option>';
			                        stockimage=element.stoliitemphoto;
			                        itemname=element.stoitemname;
		 	                  });
		 	                  $('#stockitemlimit').append(sessionlistval);
		 	                        
		 	                 $('#photooftheitem').after('<div class="form-group p-0 itemphotolist zoomimg"><img id="itemphotolist" alt="itemphoto" src="'+stockimage+'" caption="'+itemname+'" style="width:150px; height:150px;"/></div>');
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	$('#stockitemlimit').append('<option value="">No Values</option>');
		                        	$('.itemphotolist').remove();
		                        	               }
		                    });
});
	}
}

function gettheitemlimit(empid)
{
	$('img.empphoto').remove();
	$('img#empphoto').remove();
	
	$('#mechvaluesget').find('tr').remove();
	let empidvalue=empid;
	$("#withoutlimit").hide();
	$("#withlimit").hide();
let stockitemlimit=$('#stockitemlimit').val();	
if(stockitemlimit === 'null' || stockitemlimit === '' || stockitemlimit === null)
	{
	$('#stockitemlimit').addClass('green-border');
	alert("Select proper Stock Item Limit");
	return false;
	}
else
	{
	$('#stockitemlimit').removeClass('green-border');
	$.ajax({
	     method: "GET",
             url: "GetEmployeeInfo",
             data:{empidvalue:empidvalue},
             dataType: 'json',
             success : function(json) {
              var info1=json.data;
              if(info1 == 0)
      	   {
            	  $('#empphoto').append('No Records');
      	   }
         else
      	   {
             $.each(info1, function(index, element) {
             var info = element.jsonString;
             $.each(info1, function(index, element) {
            	 
             });

             $('#mechanicphoto').after('<div class="form-group empphoto zoomimg"><img class="zoomimg" src="'+element.qeukgempphoto+'" id="empphoto" alt="mechphoto" caption="Mech Photo" style="width:50px; height:50px;"/></div>');
            
            });
      	   }
             },
             async: false,
             global: false,
             error: function () {
            	 
            	 $('#empphoto').append('No Records');
             	               }
         });
	
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetLastsixRecordsofItemMechidLimits?mechidvalue="+empidvalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#mechvaluesget').append('<tr><td>No Records</td><td>No Records</td></tr>')
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
           $('#mechvaluesget').append('<tr><td>'+element.moentryempname+'</td><td>'+element.moentryitemname+'</td></tr>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#mechvaluesget').append('<tr><td>No Records</td><td>No Records</td></tr>')
              	               }
          });
	}
	
}

function getlastkginfos(empid)
{
	$('#empvaluesget').find('tr').remove();
	$("#withoutlimit").hide();
	$("#withlimit").hide();
	$('.moempphoto').remove();
	$('#moempphoto').remove();
	
	$('#kuchireport').find('option').remove();	
	$('#totalkg').val('');
	
	$('#emcode').val('');
	$('#hiddenmid').val('')
	$('#ldate').val('');
	$('#tkg').val('');
	$('#empcode').val('');
	$('#empname').val('');
	
	let empidvalue=empid;
	let getitemlist=$('#getitemlist').val();
	$('#kuchireport').find('option').remove();	
	
	// $('#stockitemlimit').find('option').remove();
	
	let status="active";
	let cateid=$('#catgoryid').val();
	let datevalue=$('#curdatevalue').val();
	let stockitemlimit=$('#stockitemlimit').val();
	
if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#curdatevalue').addClass('green-border');
	alert("Click one the date field and change the date");
	return false;
	}
else if(cateid === 'null' || cateid === '' || cateid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').addClass('green-border');
	alert("Select the proper category id");
return false;
}

else if(getitemlist === 'null' || getitemlist === '' || getitemlist === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').addClass('green-border');
	alert("Select the proper Item");
return false;
}

else if(stockitemlimit === 'null' || stockitemlimit === '' || stockitemlimit === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').addClass('green-border');
	alert("Select the stock item limit");
return false;
}

else
	{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "MOLastThreeKuchiTaking",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               var sessionlistval="";
               // sessionlistval = '<option value="">Select Any
				// value</option>';
               $.each(info1, function(index, element) {
                  var info = element.jsonString;
                  console.log(info);
                  $.each(info1, function(index, element) {
                  	 });  	 
              sessionlistval += '<option value="" style="color:blue;font-weight: bold;font-size:15px;">'+element.moentrydate+'-->'+element.moentrykg+'</option>';
                   });
	                  $('#kuchireport').append(sessionlistval);
                     },	                                          
                     async: false,
                     global: false,
                     error: function () {
                     	$('#kuchireport').append('<option value="">No Values</option>');
                     	               }
                 });
	 
	$.ajax({
	     method: "GET",
             url: "GetTotalKuchiinKG",
             data:{empidvalue:empidvalue,itemidvalue:getitemlist},
             dataType: 'json',
             success : function(json) {
              var info1=json.data;
              var sessionlistval="";
              // sessionlistval = '<option value="">Select Any
				// value</option>';
              $.each(info1, function(index, element) {
                 var info = element.jsonString;
                 console.log(info);
                 $.each(info1, function(index, element) {
                 	 });  	 
             sessionlistval = element.mototalkgvalue;
                  });
              $('#totalkg').val(sessionlistval);
                    },	                                          
                    async: false,
                    global: false,
                    error: function () {
                    	$('#totalkg').append('ERROR');
                    	               }
                });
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

            $('#moemployeephoto').after('<div class="form-group moempphoto zoomimg"><img src="'+element.qeukgempphoto+'" id="moempphoto" alt="Mo Emp. Photo" caption="Mo Photo" style="width:50px; height:50px;"/></div>');
           
           });
     	   }
            },
            async: false,
            global: false,
            error: function () {
           	 
           	 $('#moempphoto').append('No Records');
            	               }
        });
	
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetLastsixRecordsofItemEmpidLimits?empid="+empidvalue+"&getitemlist="+getitemlist,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#empvaluesget').append('<tr><td>No Records</td><td>No Records</td></tr>')
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
           $('#empvaluesget').append('<tr><td>'+element.moentrydatevalue+'</td><td>'+element.moentrycurrentlimit+'</td></tr>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empvaluesget').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
              	               }
          });
	
	//will change the below line
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetLastStockGettingItemDetails?empid="+empidvalue+"&getitemlist="+getitemlist,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
                {
                	//$('#emcode').val('No value');
                	$('#ldate').val('No value');
                	$('#tkg').val('No value');
                	$('#empcode').val('No value');
                	$('#empname').val('No value');
                }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
             // $('#emcode').val(element.mosgmcode);
            	$('#ldate').val(element.mosgdatevalue);
            	$('#tkg').val(element.mosgcurlimit);
            	$('#empcode').val(element.mosgempcode);
            	$('#empname').val(element.mosgempname);
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
            	  //$('#emcode').val('ERROR');
              	$('#ldate').val('ERROR');
              	$('#tkg').val('ERROR');
              	$('#empcode').val('ERROR');
              	$('#empname').val('ERROR'); }
          });
	
	
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetCurrentMachineID?empid="+empidvalue+"&getitemlist="+getitemlist,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
                {
                	//$('#emcode').val('No value');
                	$('#emcode').val('Not Alloted');
                	$('#hiddenmid').val('');
                }
          else
       	   {
               // let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
              $('#emcode').val(element.mosggmcode);
              $('#hiddenmid').val(element.mosggmid);
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
            	  //$('#emcode').val('ERROR');
            	  $('#emcode').val('ERROR');
                  $('#hiddenmid').val('ERROR'); }
          });
	
}
}

function getfinalkuchikg(numvalue)
{
	$("#withoutlimit").hide();
	$("#withlimit").hide();
	let totalkg=$('#totalkg').val();
	let numval=parseFloat(numvalue);
	let tkg=parseFloat(totalkg);
	let difference=tkg-numval;
	
	if(difference<=0)
	{
	alert("Check the adjustment kg");
	$('#adjustkg').addClass('green-border');
	$('#adjustkg').val('');
	$('#finkg').val('');
	return false;
	}
else
	{
	$('#adjustkg').removeClass('green-border');
	$('#finkg').val(difference);
	checkcondition();
	}
}

// $('.my-button').prop('disabled', true)
function checkcondition(){
	$("#withoutlimit").hide();
	$("#withlimit").hide();
// $(document).ready(function() {
	let stockitemlimit=$('#stockitemlimit>option:selected').text();
	let finkg=$('#finkg').val();
	console.log(finkg+" limit "+stockitemlimit);
	let limit=parseFloat(stockitemlimit);
	let f=parseFloat(finkg);
	if(limit>=f)
		{
		console.log("No Allow");
		$('#withlimit').prop('disabled', true);
		$("#withlimit").hide();
		$('#withoutlimit').prop('disabled', false);
		$("#withoutlimit").show();
	}
	else
		{
		console.log("Allow");
		$('#withlimit').prop('disabled', false);
		$('#withoutlimit').prop('disabled', true);
		$("#withoutlimit").hide();
		$("#withlimit").show();
		}
// });
}

function addmostockentryvalue()
{
	let datevalue=$('#curdatevalue').val();	
	let cateid=$('#catgoryid').val();
	let getitemlist=$('#getitemlist').val();
	let stockitemlimit=$('#stockitemlimit').val();
	let mechid=$('#mechid').val();
	let empid=$('#moempid').val();
	let employeename=$('#moempid>option:selected').text();
	let itemname=$('#getitemlist>option:selected').text();
	let totalkg=$('#totalkg').val();
	let finkg=$('#finkg').val();
	let description="normal";
	let mid=$('#hiddenmid').val();
		
if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#curdatevalue').addClass('green-border');
	alert("Click one the date field and change the date");
	return false;
	}
else if(cateid === 'null' || cateid === '' || cateid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').addClass('green-border');
	alert("Select the proper category id");
return false;
}

else if(getitemlist === 'null' || getitemlist === '' || getitemlist === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').addClass('green-border');
	alert("Select the proper Item");
return false;
}

else if(stockitemlimit === 'null' || stockitemlimit === '' || stockitemlimit === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').addClass('green-border');
	alert("Select the stock item limit");
return false;
}
else if(mechid === 'null' || mechid === '' || mechid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').addClass('green-border');
	alert("Select proper Mechanical");
return false;
}
else if(empid === 'null' || empid === '' || empid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').addClass('green-border');
	alert("Select the proper MO Employee");
return false;
}
else if(totalkg === 'null' || totalkg === '' || totalkg === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').removeClass('green-border');
	$('#totalkg').addClass('green-border');
	alert("Enter the total kg.");
return false;
}
else if(finkg === 'null' || finkg === '' || finkg === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').addClass('green-border');
	$('#totalkg').addClass('green-border');
	$('#finkg').addClass('green-border');
	$('#adjustkg').addClass('green-border');
	alert("Check the adjustment kg or Check the mo employee field or Refresh the page and try again");
return false;
}
else if(mid=== 'null' || mid==='' || mid===null)
	{
	$('#emcode').addClass('green-border');
	alert("Machine not alloted (or) Refresh the page and try again");
	}
else{
	
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#adjustkg').removeClass('green-border');
	$('#emcode').removeClass('green-border');
     var dataString="datevalue="+datevalue+"&cateid="+cateid+"&getitemlist="+getitemlist+
     "&stockitemlimit="+stockitemlimit+"&mechid="+mechid+"&empid="+empid+
     "&totalkg="+totalkg+"&finkg="+finkg+"&description="+description+
     "&employeename="+employeename+"&itemname="+itemname+"&mid="+mid;
      $.ajax({
      type:"POST",
      url:"AddPrimaryStockMoEntry",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
 }
}

function addmostockexceedlimit()
{
	let datevalue=$('#curdatevalue').val();	
	let cateid=$('#catgoryid').val();
	let getitemlist=$('#getitemlist').val();
	let stockitemlimit=$('#stockitemlimit').val();
	let mechid=$('#mechid').val();
	let empid=$('#moempid').val();
	let employeename=$('#moempid>option:selected').text();
	let itemname=$('#getitemlist>option:selected').text();
	let totalkg=$('#totalkg').val();
	let finkg=$('#finkg').val();
	let description="normal";
	let mid=$('#hiddenmid').val();
		alert(mid);
if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#curdatevalue').addClass('green-border');
	alert("Click one the date field and change the date");
	return false;
	}
else if(cateid === 'null' || cateid === '' || cateid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').addClass('green-border');
	alert("Select the proper category id");
return false;
}

else if(getitemlist === 'null' || getitemlist === '' || getitemlist === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').addClass('green-border');
	alert("Select the proper Item");
return false;
}

else if(stockitemlimit === 'null' || stockitemlimit === '' || stockitemlimit === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').addClass('green-border');
	alert("Select the stock item limit");
return false;
}
else if(mechid === 'null' || mechid === '' || mechid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').addClass('green-border');
	alert("Select proper Mechanical");
return false;
}
else if(empid === 'null' || empid === '' || empid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').addClass('green-border');
	alert("Select the proper MO Employee");
return false;
}
else if(totalkg === 'null' || totalkg === '' || totalkg === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').removeClass('green-border');
	$('#totalkg').addClass('green-border');
	alert("Enter the total kg.");
return false;
}
else if(finkg === 'null' || finkg === '' || finkg === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').addClass('green-border');
	$('#totalkg').addClass('green-border');
	$('#finkg').addClass('green-border');
	$('#adjustkg').addClass('green-border');
	alert("Check the adjustment kg or Check the mo employee field or Refresh the page and try again");
return false;
}
else if(mid==='null' || mid ==='' || mid===null)
	{
	$('#emcode').addClass('green-border');
	alert("Machine not alloted (or) refresh the page and try again");
	return false;
	}
else{
	
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#adjustkg').removeClass('green-border');
	
     var dataString="datevalue="+datevalue+"&cateid="+cateid+"&getitemlist="+getitemlist+
     "&stockitemlimit="+stockitemlimit+"&mechid="+mechid+"&empid="+empid+
     "&totalkg="+totalkg+"&finkg="+finkg+"&description="+description+"&employeename="+employeename+"&itemname="+itemname+"&mid="+mid;
      $.ajax({
      type:"POST",
      url:"AddPrimaryStockLimitCrossed",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
 }
}

function backtostocklimitpage()
{
	$.ajax({url:"stockentry.jsp", async: false, success: function(result){
		$(".content-wrapper").html(result);
		}});
}

function addapproveforappliedcandidates()
{
	$.ajax({url:"stocklimitnotreachedemployeelist.jsp", async: false, success: function(result){
		$(".stockentryclass").html(result);
		}});
	

}

function updateapproveonstockrequest(id) {

    if (confirm("Are you sure?, Do you want to approve this?")) {
    	var value=id;
    	var setstatus='approved';
    		$.ajax({
    		url:"UpdateStockLimitRequestStatus",
    		type:"post",
    		data:"empid="+value+"&status="+setstatus,
    		async: false,
    		success:function(data){
    		$(".content-wrapper").html(data);
    		}
    		
    		});
    }
    return false;
}

function deletestocklimitunreachedrequest(id)
{
	if (confirm("Are you sure?, Do you want to delete this?")) {
    	var value=id;
    		$.ajax({
    		url:"DeleteStockItemLimitCrossedRequest",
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

function gettoissuetheapprovedempstock()
{
	$.ajax({url:"stockmoapprovedentry.jsp", async: false, success: function(result){
		$(".stockentryclass").html(result);
		}});
	

}

function getstocklimitunreacheddetails(empid)
{
	$('#empvaluesget').find('tr').remove();
	
	$('.moempphoto').remove();
	$('#moempphoto').remove();
	$('#ritemname').val('');
       $('#totalkg').val('');
       $('#getdatevalue').val('');
       $('#stitemid').val('');
       $('#stocatid').val('');
       $('#limititemid').val('');
	$('#kuchireport').find('option').remove();	
	$('#totalkg').val('');
	$('#hiddenmid').val('');
	let empidvalue=empid;
	
	let getitemlist=$('#getitemlist').val();
	$('#kuchireport').find('option').remove();	
	
	// $('#stockitemlimit').find('option').remove();
	
	let status="active";
	let cateid=$('#catgoryid').val();
	let datevalue=$('#getdatevalue').val();
	let stockitemlimit=$('#stockitemlimit').val();
	
	
	$.ajax({
	     method: "GET",
              url: "GetStockItemLimitUnreachedRequestedInformation",
              data:{empidvalue:empidvalue},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               var sessionlistval="";
               var datevalue="";
               var itemid="";
               var totalkg="";
               var stocatid="";
               var limititemid="";
               var itemname="";
               var mid="";
               // sessionlistval = '<option value="">Select Any
				// value</option>';
               $.each(info1, function(index, element) {
                  var info = element.jsonString;
                  console.log(info);
                  $.each(info1, function(index, element) {
                  	 });  	 
                  datevalue=element.moentrylidatevalue;
                  itemid=element.moentrylistitemid;
                  totalkg=element.moentrylitotalkg;
                  stocatid=element.moentrylistocatid;
                  limititemid=element.moentrylilimititemid;
                  itemname=element.moentryliitemname;
                  mid=element.moentrylimid;
                   });
	                  $('#ritemname').val(itemname);
	                  $('#totalkg').val(totalkg);
	                  $('#getdatevalue').val(datevalue);
	                  $('#stitemid').val(itemid);
	                  $('#stocatid').val(stocatid);
	                  $('#limititemid').val(limititemid);
	                  $('#hiddenmid').val(mid);
                     },	                                          
                     async: false,
                     global: false,
                     error: function () {
                    	 $('#ritemname').val('ERROR');
   	                  $('#totalkg').val('ERROR');
   	                  $('#getdatevalue').val('ERROR');
   	                  $('#stitemid').val('ERROR');
   	                  $('#stocatid').val('ERROR');
   	                  $('#limititemid').val('ERROR');
   	               $('#hiddenmid').val('');
                     	               }
                 });
	 
	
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

            $('#moemployeephoto').after('<div class="form-group moempphoto zoomimg"><img src="'+element.qeukgempphoto+'" id="moempphoto" alt="Mo Emp. Photo" caption="Mo Photo" style="width:50px; height:50px;"/></div>');
           
           });
     	   }
            },
            async: false,
            global: false,
            error: function () {
           	 
           	 $('#moempphoto').append('No Records');
            	               }
        });
	
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetLastsixRecordsofItemEmpidLimits?empid="+empidvalue+"&getitemlist="+getitemlist,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#empvaluesget').append('<tr><td>No Records</td><td>No Records</td></tr>')
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
           $('#empvaluesget').append('<tr><td>'+element.moentrydatevalue+'</td><td>'+element.moentrycurrentlimit+'</td></tr>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empvaluesget').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
              	               }
          });
	}

function addlimitunreachedapprovedemprequeststock()
{
	let datevalue=$('#getdatevalue').val();	
	let cateid=$('#stocatid').val();
	let getitemlist=$('#stitemid').val();
	let stockitemlimit=$('#limititemid').val();
	let mechid=$('#mechid').val();
	let empid=$('#moempid').val();
	let employeename=$('#moempid>option:selected').text();
	let itemname=$('#ritemname>option:selected').text();
	let totalkg=$('#totalkg').val();
	let finkg=$('#totalkg').val();
	let description="limit unreached and approved by md";
	let mid=$('#hiddenmid').val();
		
if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#getdatevalue').addClass('green-border');
	alert("Click one the date field and change the date");
	return false;
	}
else if(cateid === 'null' || cateid === '' || cateid === null)
{
	$('#getdatevalue').removeClass('green-border');
	$('#stocatid').addClass('green-border');
	alert("Select the proper category id");
return false;
}

else if(getitemlist === 'null' || getitemlist === '' || getitemlist === null)
{
	$('#getdatevalue').removeClass('green-border');
	$('#stocatid').removeClass('green-border');
	$('#stitemid').addClass('green-border');
	alert("Select the proper Item");
return false;
}

else if(stockitemlimit === 'null' || stockitemlimit === '' || stockitemlimit === null)
{
	$('#getdatevalue').removeClass('green-border');
	$('#stocatid').removeClass('green-border');
	$('#stitemid').removeClass('green-border');
	$('#limititemid').addClass('green-border');
	alert("Select the stock item limit");
return false;
}
else if(mechid === 'null' || mechid === '' || mechid === null)
{
	$('#getdatevalue').removeClass('green-border');
	$('#stocatid').removeClass('green-border');
	$('#stitemid').removeClass('green-border');
	$('#limititemid').removeClass('green-border');
	$('mechid').addClass('green-border');
	alert("Select proper Mechanical");
return false;
}
else if(empid === 'null' || empid === '' || empid === null)
{
	$('#getdatevalue').removeClass('green-border');
	$('#stocatid').removeClass('green-border');
	$('#stitemid').removeClass('green-border');
	$('#limititemid').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').addClass('green-border');
	alert("Select the proper MO Employee");
return false;
}
else if(totalkg === 'null' || totalkg === '' || totalkg === null)
{
	$('#getdatevalue').removeClass('green-border');
	$('#stocatid').removeClass('green-border');
	$('#stitemid').removeClass('green-border');
	$('#limititemid').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').removeClass('green-border');
	$('#totalkg').addClass('green-border');
	alert("Enter the total kg.");
return false;
}
else if(finkg === 'null' || finkg === '' || finkg === null)
{
	$('#getdatevalue').removeClass('green-border');
	$('#stocatid').removeClass('green-border');
	$('#stitemid').removeClass('green-border');
	$('#limititemid').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').addClass('green-border');
	$('#totalkg').addClass('green-border');
	$('#finkg').addClass('green-border');
	$('#adjustkg').addClass('green-border');
	alert("Check the adjustment kg or Check the mo employee field or Refresh the page and try again");
return false;
}
else if(mid === 'null' || mid=== ''|| mid ===null)
	{
	alert("Machine not alloted (or) Refresh the page and try again");
	return false;
	}
else{
	
	$('#getdatevalue').removeClass('green-border');
	$('#stocatid').removeClass('green-border');
	$('#stitemid').removeClass('green-border');
	$('#limititemid').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	$('#finkg').removeClass('green-border');
	$('#adjustkg').removeClass('green-border');
	
     var dataString="datevalue="+datevalue+"&cateid="+cateid+"&getitemlist="+getitemlist+
     "&stockitemlimit="+stockitemlimit+"&mechid="+mechid+"&empid="+empid+
     "&totalkg="+totalkg+"&finkg="+finkg+"&description="
     +description+"&employeename="+employeename+"&itemname="+itemname+"&mid="+mid;
      $.ajax({
      type:"POST",
      url:"AddLimitUnreachedApprovedPrimaryStockMoEntry",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
 }
}

function primarystockentryreport()
{

$.ajax({url:"primarystockentryreport.jsp", async: false, success: function(result){
	$(".stockentryclass").html(result);
	}
});
}

function detailsofprimarystockentryreport()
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
	    	url:"primarystockentryreport.jsp?startdate="+startdate+"&enddate="+enddate, 
	    	type:"post",
	    	data:"startdate="+startdate+"&enddate="+enddate, 
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}


function deletestockentryanditemaddedtobase(id)
{
	if (confirm("Are you sure?, Do you want to delete this?")) {
    	var value=id;
    		$.ajax({
    		url:"DeleteStockEntryandItemIncreased",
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
	  $("#secstockentry").unbind("click").click(function(e){
	  e.preventDefault();
	    e.stopPropagation();
$.ajax({url:"secondarystockentry.jsp", async: false, success: function(result){
$(".content-wrapper").html(result);
}});
});
});

function addsecstockentry()
{
	
	$.ajax({
		
		url:"secstockmoentry.jsp", async: false, success: function(result){
		$(".stockentryclass").html(result);
		}});
}

function selectsecondaryitemlimit(stockcatid)
{
	
	
	$('#stockitemlimit').find('option').remove();
	
	let status="active";
	let cateid=$('#catgoryid').val();
	let datevalue=$('#curdatevalue').val();
if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#curdatevalue').addClass('green-border');
	alert("Click one the date field and change the date");
	return false;
	}
else if(cateid === 'null' || cateid === '' || cateid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').addClass('green-border');
	alert("Select the proper category id");
return false;
}
else
	{

$(document).ready(function() {
	// $('#photooftheitem').prepend('<img id="theImg" src="theImg.png" />')
	$('#itemphotolist').remove();
	$('.itemphotolist').remove();
	//$('#stockitemlimit').val();
					$.ajax({
								method: "GET",
		                        url: "SecondaryItemBasedLimit?getcatid="+stockcatid+"&statusvalue="+status,
		                        dataType: 'json',
		                        success : function(json) {
		 	                    var info1=json.data;
		 	                   // var sessionlistval;
		 	                    var stockimage;
		 	                    var itemname;
		 	                   // sessionlistval = '<option value="">Select Any value</option>';
		 	                    $.each(info1, function(index, element) {
			                        var info = element.jsonString;
			                        console.log(info);
			                        $.each(info1, function(index, element) {
			                        	 });  	                  
			                       // sessionlistval += '<option value="'+element.stoliitid+'">'+element.stoitemlimit+'</option>';
			                        //sessionlistval=stoitemsumofkg
			                        stockimage=element.stoliitemphoto;
			                        itemname=element.stoitemname;
		 	                  });
		 	                 // $('#stockitemlimit').append(sessionlistval);
		 	                       
		 	                 $('#photooftheitem').after('<div class="form-group p-0 itemphotolist zoomimg"><img id="itemphotolist" alt="itemphoto" src="'+stockimage+'" caption="'+itemname+'" style="width:150px; height:150px;"/></div>');
		                        },	                                          
		                        async: false,
		                        global: false,
		                        error: function () {
		                        	//$('#stockitemlimit').val('No Values');
		                        	$('.itemphotolist').remove();
		                        	               }
		                    });
});
	}
}

function getthesecondaryitemlimit(empid)
{
	$('img.empphoto').remove();
	$('img#empphoto').remove();
	
	$('#mechvaluesget').find('tr').remove();
	let empidvalue=empid;
	$("#withoutlimit").hide();
	$("#withlimit").hide();
//let stockitemlimit=$('#stockitemlimit').val();	
/*if(stockitemlimit === 'null' || stockitemlimit === '' || stockitemlimit === null)
	{
	$('#stockitemlimit').addClass('green-border');
	alert("Select proper Stock Item Limit");
	return false;
	}
else
	{*/
	//$('#stockitemlimit').removeClass('green-border');
	$.ajax({
	     method: "GET",
             url: "GetEmployeeInfo",
             data:{empidvalue:empidvalue},
             dataType: 'json',
             success : function(json) {
              var info1=json.data;
              if(info1 == 0)
      	   {
            	  $('#empphoto').append('No Records');
      	   }
         else
      	   {
             $.each(info1, function(index, element) {
             var info = element.jsonString;
             $.each(info1, function(index, element) {
            	 
             });

             $('#mechanicphoto').after('<div class="form-group empphoto zoomimg"><img class="zoomimg" src="'+element.qeukgempphoto+'" id="empphoto" alt="mechphoto" caption="Mech Photo" style="width:50px; height:50px;"/></div>');
            
            });
      	   }
             },
             async: false,
             global: false,
             error: function () {
            	 
            	 $('#empphoto').append('No Records');
             	               }
         });
	
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetLastsixRecordsofSecondarytemMechidLimits?mechidvalue="+empidvalue,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#mechvaluesget').append('<tr><td>No Records</td><td>No Records</td></tr>')
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
           $('#mechvaluesget').append('<tr><td>'+element.moentryempname+'</td><td>'+element.moentryitemname+'</td></tr>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#mechvaluesget').append('<tr><td>No Records</td><td>No Records</td></tr>')
              	               }
          });
}

function getseclastkginfos(empid)
{
	$('#ldate').val('');
	$('#tkg').val('');
	$('#empcode').val('');
	$('#empname').val('');
	$('#empvaluesget').find('tr').remove();
	$("#withoutlimit").hide();
	$("#withlimit").hide();
	$('.moempphoto').remove();
	$('#moempphoto').remove();
	$('#emcode').val('');
    $('#hiddenmid').val('');
	$('#kuchireport').find('option').remove();	
	$('#totalkg').val('');
	let empidvalue=empid;
	let getitemlist=$('#getitemlist').val();
	$('#kuchireport').find('option').remove();	
	
	// $('#stockitemlimit').find('option').remove();
	
	let status="active";
	let cateid=$('#catgoryid').val();
	let datevalue=$('#curdatevalue').val();
	let stockitemlimit=$('#stockitemlimit').val();
	
if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#curdatevalue').addClass('green-border');
	alert("Click one the date field and change the date");
	return false;
	}
else if(cateid === 'null' || cateid === '' || cateid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').addClass('green-border');
	alert("Select the proper category id");
return false;
}

else if(getitemlist === 'null' || getitemlist === '' || getitemlist === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').addClass('green-border');
	alert("Select the proper Item");
return false;
}

else if(stockitemlimit === 'null' || stockitemlimit === '' || stockitemlimit === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').addClass('green-border');
	alert("Select the stock item limit");
return false;
}

else
	{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#stockitemlimit').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$.ajax({
	     method: "GET",
              url: "MOSameFiveSecondarySpareList",
              data:{getitemlist:getitemlist},
              dataType: 'json',
              success : function(json) {
               var info1=json.data;
               var sessionlistval="";
               // sessionlistval = '<option value="">Select Any
				// value</option>';
               $.each(info1, function(index, element) {
                  var info = element.jsonString;
                  console.log(info);
                  $.each(info1, function(index, element) {
                  	 });  	 
              sessionlistval += '<option value="" style="color:blue;font-weight: bold;font-size:13px;">'+element.secmoempname+'-->'+element.secmodatevalue+'-->'+element.secmosumofkg+'kgs.</option>';
                   });
	                  $('#kuchireport').append(sessionlistval);
                     },	                                          
                     async: false,
                     global: false,
                     error: function () {
                     	$('#kuchireport').append('<option value="">No Values</option>');
                     	               }
                 });
	$.ajax({
	     method: "GET",
             url: "GetTotalSecondaryKuchiinKG",
             data:{empidvalue:empidvalue,itemidvalue:getitemlist},
             dataType: 'json',
             success : function(json) {
              var info1=json.data;
              var sessionlistval="";
              // sessionlistval = '<option value="">Select Any
				// value</option>';
              $.each(info1, function(index, element) {
                 var info = element.jsonString;
                 console.log(info);
                 $.each(info1, function(index, element) {
                 	 });  	 
             sessionlistval = element.mototalkgvalue;
                  });
              $('#totalkg').val(sessionlistval);
                    },	                                          
                    async: false,
                    global: false,
                    error: function () {
                    	$('#totalkg').append('ERROR');
                    	               }
                });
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

            $('#moemployeephoto').after('<div class="form-group moempphoto zoomimg"><img src="'+element.qeukgempphoto+'" id="moempphoto" alt="Mo Emp. Photo" caption="Mo Photo" style="width:50px; height:50px;"/></div>');
           
           });
     	   }
            },
            async: false,
            global: false,
            error: function () {
           	 
           	 $('#moempphoto').append('No Records');
            	               }
        });
	
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetLastsixRecordSecItemEmpidLimits?empid="+empidvalue+"&getitemlist="+getitemlist,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
       	   {
       	  $('#empvaluesget').append('<tr><td>No Records</td><td>No Records</td></tr>')
       	   }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
           $('#empvaluesget').append('<tr><td>'+element.moentrydatevalue+'</td><td>'+element.moentryitemname+'</td></tr>')
           count++;
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
              	$('#empvaluesget').append('<tr><td>No Records</td><td>No Records</td><td>No Records</td></tr>')
              	               }
          });
	
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetCurrentMachineID?empid="+empidvalue+"&getitemlist="+getitemlist,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
                {
                	//$('#emcode').val('No value');
                	$('#emcode').val('Not Alloted');
                	$('#hiddenmid').val('');
                }
          else
       	   {
               // let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
              $('#emcode').val(element.mosggmcode);
              $('#hiddenmid').val(element.mosggmid);
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
            	  //$('#emcode').val('ERROR');
            	  $('#emcode').val('ERROR');
                  $('#hiddenmid').val('ERROR'); }
          });
	
	$.ajax({
		// changeable value GetStuPayHisSidCid
	     type: "GET",
              url: "GetLastSecStockGettingItemDetails?empid="+empidvalue+"&getitemlist="+getitemlist,
              dataType: 'json',
              success : function(json) {
                var info1=json.data;
                if(info1 == 0)
                {
                	//$('#emcode').val('No value');
                	$('#ldate').val('No value');
                	$('#tkg').val('No value');
                	$('#empcode').val('No value');
                	$('#empname').val('No value');
                }
          else
       	   {
                let count=1;
                $.each(info1, function(index, element) {
              var info = element.jsonString;
              $.each(info1, function(index, element) {
              });
           
             // $('#emcode').val(element.mosgmcode);
            	$('#ldate').val(element.mosgdatevalue);
            	$('#tkg').val(element.mosgcurlimit);
            	$('#empcode').val(element.mosgempcode);
            	$('#empname').val(element.mosgempname);
             });
       	   }
              },
              async: false,
              global: false,
              error: function () {
            	  //$('#emcode').val('ERROR');
              	$('#ldate').val('ERROR');
              	$('#tkg').val('ERROR');
              	$('#empcode').val('ERROR');
              	$('#empname').val('ERROR'); }
          });
	
}
}

function addmosecspareentryvalue()
{
	let datevalue=$('#curdatevalue').val();	
	let cateid=$('#catgoryid').val();
	let getitemlist=$('#getitemlist').val();
	//let stockitemlimit=$('#stockitemlimit').val();
	let mechid=$('#mechid').val();
	let empid=$('#moempid').val();
	let employeename=$('#moempid>option:selected').text();
	let itemname=$('#getitemlist>option:selected').text();
	let totalkg=$('#totalkg').val();
	let mid=$('#hiddenmid').val();
	//let finkg=$('#finkg').val();
	let description="normal";
		
if(datevalue === 'null' || datevalue === '' || datevalue === null)
	{
	$('#curdatevalue').addClass('green-border');
	alert("Click one the date field and change the date");
	return false;
	}
else if(cateid === 'null' || cateid === '' || cateid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').addClass('green-border');
	alert("Select the proper category id");
return false;
}

else if(getitemlist === 'null' || getitemlist === '' || getitemlist === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').addClass('green-border');
	alert("Select the proper Item");
return false;
}

/*else if(stockitemlimit === 'null' || stockitemlimit === '' || stockitemlimit === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	$('#stockitemlimit').addClass('green-border');
	alert("Select the stock item limit");
return false;
}*/
else if(mechid === 'null' || mechid === '' || mechid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	//$('#stockitemlimit').removeClass('green-border');
	$('mechid').addClass('green-border');
	alert("Select proper Mechanical");
return false;
}
else if(empid === 'null' || empid === '' || empid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	//$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').addClass('green-border');
	alert("Select the proper MO Employee");
return false;
}
else if(totalkg === 'null' || totalkg === '' || totalkg === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	//$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').removeClass('green-border');
	$('#totalkg').addClass('green-border');
	alert("Enter the total kg.");
return false;
}
else if(mid === 'null' || mid === '' || mid === null)
{
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	//$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').removeClass('green-border');
	$('#emcode').addClass('green-border');
	
	alert("Machine not alloted or Refresh the page and try again");
return false;
}
else{
	
	$('#curdatevalue').removeClass('green-border');
	$('#catgoryid').removeClass('green-border');
	$('#getitemlist').removeClass('green-border');
	//$('#stockitemlimit').removeClass('green-border');
	$('mechid').removeClass('green-border');
	$('#moempid').removeClass('green-border');
	$('#totalkg').removeClass('green-border');
	//$('#finkg').removeClass('green-border');
	$('#adjustkg').removeClass('green-border');
	
     var dataString="datevalue="+datevalue+"&cateid="+cateid+"&getitemlist="+getitemlist+
     "&mechid="+mechid+"&empid="+empid+"&totalkg="+totalkg+"&mid="+mid+
     "&description="+description+"&employeename="+employeename+"&itemname="+itemname;
      $.ajax({
      type:"POST",
      url:"AddSecondaryStockMoEntry",
      async: false,
      data: dataString,
      success: function(data){
      $('.content-wrapper').html(data);
 }
});
 }
}

function backtosecsparepage()
{
	$.ajax({url:"secondarystockentry.jsp", async: false, success: function(result){
		$(".content-wrapper").html(result);
		}});
}

function secondarystockentryreport()
{

$.ajax({url:"secondarystockentryreport.jsp", async: false, success: function(result){
	$(".stockentryclass").html(result);
	}
});
}

function detailsofsecondarysparereport()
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
	    	url:"secondarystockentryreport.jsp?startdate="+startdate+"&enddate="+enddate, 
	    	type:"post",
	    	data:"startdate="+startdate+"&enddate="+enddate, 
	    	async: false, 
	    	success: function(data){
	    	$(".content-wrapper").html(data);
	    	}});
	    	}
});
}

function deletesecstockentryanditemaddedtobase(id)
{
	if (confirm("Are you sure?, Do you want to delete this?")) {
    	var value=id;
    		$.ajax({
    		url:"DeleteSecStockEntryandItemIncreased",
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

function setlowsparealert()
{
	$.ajax({url:"setlowsparealert.jsp", async: false, success: function(result){
		$("#insidestockitemlist").html(result);
		}});
}

$(document).ready(function(){
	$(".setsparenotification").click(function(){
	var stitemid=$(this).attr('id'); 
	//alert(stitemid);
	$.ajax({
	url:"setlowsparealert.jsp",
	type:"post",
	data:"stitemid="+stitemid,
	async: false,
	success:function(data){
	$(".content-wrapper").html(data);
	}
	});
	});
});

function setreminder()
{
	let stiitemid=$('#hiddenstiid').val();
	let reminder=$('#remindervalue').val();
	if(reminder==='null' || reminder===''||reminder===null)
	  {
	  alert("Set the reminder value");
	  $('#remindervalue').addClass('green-border');
	  $("#remindervalue").fadeIn("slow");
	return false;
	  }
  else if(stiitemid==='null' || stiitemid===''||stiitemid===null || stiitemid ===0)
	  {
	  alert("Refresh the page and try again");
	  $('#remindervalue').removeClass('green-border');
	  
	return false;
	  }
  else
	{
	  $('#remindervalue').removeClass('green-border');
	  
$.ajax({
	url:"UpdateStockReminderValue?stiitemid="+stiitemid+"&reminder="+reminder, 
	type:"post",
	data:"stiitemid="+stiitemid+"&reminder="+reminder, 
	async: false, 
	success: function(data){
	$(".content-wrapper").html(data);
	}});
	}
}