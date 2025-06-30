<%@page import="com.google.gson.Gson"%>
<%@page import="java.util.List"%>
<%@page import="java.util.HashMap"%>
<%@page import="java.util.Iterator"%>

<%@page import="com.samridhi.bean.staffs.StaffBean"%>
<%@page import="com.samridhi.service.staffs.StaffsDetailsService"%>
<%@page import="com.samridhi.controller.general.imagedelivery.staffphoto.ImageDelivery"%>
<%@page language="java" contentType="text/html; charset=ISO-8859-1"
    pageEncoding="ISO-8859-1"%>
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1">
<title>Staff Basic Details</title>


<link rel="stylesheet" href="css/dataTables.bootstrap4.min.css">
  <link rel="stylesheet" href="css/responsive.bootstrap4.min.css">
    <link rel="stylesheet" href="css/sansuriya.css">
<style>
.error {
  color: #F00;
  background-color: #FFF;
}
</style>
</head>
<body>
<%
    if((session.getAttribute("uname"))!=null)
    {
    %>
<%
String user = (String) session.getAttribute("uname");
/* out.println(user); */
String userName = null;
String sessionID = null;
Cookie[] cookies = request.getCookies();
if(cookies !=null){
for(Cookie cookie : cookies){
	if(cookie.getName().equals("uname")) userName = cookie.getValue();
	if(cookie.getName().equals("JSESSIONID")) sessionID = cookie.getValue();
}
}
%>
<%
String message = "";
String successMessage="";
String errorMessage="";
	String errormessage = "";
	String umessage = "";
	String gdelmessage="";
	String delmessage="";
	String getdelmessage="";

	String geterror=request.getParameter("error");
	String getmessage = request.getParameter("message");
	String updatemessage=request.getParameter("updatemess");
	successMessage = (String) session.getAttribute("successMessage");
	errorMessage = (String) session.getAttribute("errorMessage");
	getdelmessage = (String) session.getAttribute("delmessage");
    
	if(getmessage!="" & getmessage!=null)
	{
		message=getmessage+"  Added Successfully   ............"; 
	}
	if(geterror!="" & geterror !=null)
	{
	errormessage=geterror+" staff Bank details already exist";	
	}
	if(updatemessage!="" & updatemessage!=null)
	{
		umessage="Staff Bank details updated Successfully   ............"; 
		
	}
	if(updatemessage=="" & updatemessage==null)
	{
		message="failed";
	}

	if(delmessage!="" & delmessage !=null)
	{
		gdelmessage="Staff Bank Details deleted Successfully";	
	}
	if (successMessage !=null) {
		message = successMessage;
		session.removeAttribute("successMessage");
	}
	if (errorMessage !=null) {
		errormessage = errorMessage;
		session.removeAttribute("errorMessage");
	}

	if (getdelmessage !=null) {
		delmessage = getdelmessage;
		session.removeAttribute("delmessage");
	}
	if (successMessage !=null) {
		message = successMessage;
		session.removeAttribute("successMessage");
	}
	if (errorMessage !=null) {
		errormessage = errorMessage;
		session.removeAttribute("errorMessage");
	}

	if (getdelmessage !=null) {
		delmessage = getdelmessage;
		session.removeAttribute("delmessage");
	}
	%>

<% if (message!="") {%>
  <div class="alert alert-success" id="success-alert">
  <button type="button" class="close" data-dismiss="alert">x</button>
  <strong>Success! </strong> <%= message %>
</div>	
<% } %>
       
       <% if (errormessage!="") {%>
   <div class="alert alert-warning" id="warning-alert">
<button type="button" class="close" data-dismiss="alert">x</button>
  <strong>Warning! </strong> <%= errormessage %>
</div>
   <% } %>     
             
             <% if (umessage!="") {%>
   <div class="alert alert-info" id="info-alert">
<button type="button" class="close" data-dismiss="alert">x</button>
  <strong>Info! </strong> <%= umessage %>
</div>
   <% } %>
               
                  <% if (gdelmessage!="") {%>
   <div class="alert alert-danger" id="danger-alert">
<button type="button" class="close" data-dismiss="alert">x</button>
  <strong>Info! </strong> <%= gdelmessage %>
</div>
   <% } %>
               
        <% if (delmessage!="") {%>
   <div class="alert alert-danger" id="danger-alert">
<button type="button" class="close" data-dismiss="alert">x</button>
  <strong>Info! </strong> <%= delmessage %>
</div>
   <% } %>       
             
 <div id="contentupdate-modal" class="modal fade" id="modal-default" data-backdrop="false" tabindex="-1" aria-hidden="true">
 
   
        <div class="modal-dialog">
          <div class="modal-content">
            <form method="post" id="empaddform" autocomplete="off">
            	<div class="modal-header">
              <h4 class="modal-title">Add / Change Staff's Bank details</h4>
              <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
              </button>
            </div>
           
            <div class="modal-body" id="contentupdatebody">
            		                
            	</div>	                    
                    
	       	
            <div class="modal-footer justify-content-between">
              <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
              <input type="submit" class="btn btn-primary " value="SAVE" onclick="addbankdetails()"><!-- onclick="addstaffdetail()" -->
            </div> 
            
             </form>
             </div>
             </div>
            
            </div>
          
                <div class="col-12">
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Staff's Bank Details</h3>
<!-- <div class="card-tools">
<div class="col">
	<div class="btn btn-info">
                  <i class="fas fa-home"></i><a onclick="javascript:window.location='home.jsp'">Home</a>
                </div>
</div>
</div>  -->       
<div class="card-tools">
            <button type="button" class="btn btn-tool" data-card-widget="collapse" title="Collapse">
              <i class="fas fa-minus"></i>
            </button>
            <button type="button" class="btn btn-tool" data-card-widget="remove" title="Remove">
              <i class="fas fa-times"></i>
            </button>
          </div>  
<!-- <div class="card-tools">
<div class="col">
	
	<div class="btn btn-light">
                  <i class="fas fa-file-pdf"></i> <a onclick="location.href='ExportFacToPDF'">PDF</a>
                </div>
	</div>
</div> -->

     <div class="card-tools">
<div class="col">
	<div class="btn btn-light">
     <i class="fas fa-file-excel"></i> <a onclick="location.href='StaffBankExcel'">EXCEL</a>
                </div>
</div>
</div> 

 
</div>
              <div class="card-body table-responsive p-0 bankdetails">
                <table id="dataTable" class="table table-head-fixed table-hover text-nowrap" class="display" style="width:100%">
                  <thead>
                    <tr>
                    <th>SI. NO.</th>
                      <!-- <th>i</th> -->
                      <th>STAFFCODE</th>
                      <th>PHOTO</th>
                      <th>STAFF NAME</th>
                      <th>ACCOUNT HOLDER NAME</th>
                      <th>BANK NAME</th>
                      <th>IFSC CODE</th>
                      <th>ACC. NO</th>
                      <th>ACTION</th>
                      </tr>
                  </thead>
                  <tbody id="tbodyid">
                   <%! int x = 1; %>
 					<%int count=0; %>
                <%StaffsDetailsService ss1=new StaffsDetailsService();

  String status="active";
  //String depttype=deptypeval;
  List<StaffBean> l=ss1.getStaffsDetails(status);
	Iterator<StaffBean> itr=l.listIterator();
	while(itr.hasNext())
	{
		if(count%2==0){
			StaffBean sb1=(StaffBean)itr.next();
	%> 
                    <tr>
                    <td><%=x %>.<%x++;%></td>
                     <%-- <td><input class="radio" type="radio" name="studetailcheckbox" value="<%=sb1.getEmpid()%>" id="raempid"/></td> --%>
                      <td> <%=sb1.getStaffcode()%></td>
                      <td class="pop"><img src="${pageContext.request.contextPath}/ImageDelivery?file=<%=sb1.getStaffphoto() %>"
                     id="<%=sb1.getStaffid()%>" alt="Photo Not Available" title="Staff Photo" 
                     width="100px" height="100px"> </td><!--  style="border-radius: 50%;" -->
                      <td><%=sb1.getStaffname()%></td>
                      <td><%=sb1.getAccholdername()%></td>
                      <td><%=sb1.getBankname()%></td>
                      <td><%=sb1.getIfsccode()%></td>
                      <td><%=sb1.getAccountno()%></td>
      				      
                      <td><button type="button" class="btn btn-info" id="<%=sb1.getStaffid()%>" data-toggle="modal" data-target="#contentupdate-modal"
                      onclick="updatestaffbankdetails(this.id)">
                  <i class="fas fa-edit"></i> Add/Update
                </button>
                </td>
                    </tr>
                   <%}count++; %>
   <% }%>
   <% if(count==0){ %>
   <tr class="empty"><td colspan="9">No Records Found</td></tr><%}%>
                  </tbody>
                  <%x=1;%>
                </table>
              </div>
              </div>
              </div>
       <%} 
    else
    {
    	
    	HttpSession session1 = request.getSession();
    	session1.removeAttribute("uname");
    	System.out.println("College management User="+session1.getAttribute("uname"));
    	session1.invalidate();
    	response.sendRedirect(request.getContextPath()+"/index.html");
   
     }
    %>
	</body>
	
<script src="js/jquery.dataTables.min.js"></script>
<script src="js/dataTables.bootstrap4.min.js"></script>
<script src="js/dataTables.responsive.min.js"></script>
<script src="js/responsive.bootstrap4.min.js"></script>

<script src="js/jquery-validation/jquery.validate.js" type="text/javascript"></script>
<script src="js/jquery-validation/jquery.validate.min.js" type="text/javascript"></script>
<script src="js/jquery-validation/additional-methods.js" type="text/javascript"></script>
<script src="js/client.js" type="text/javascript"></script>
</html>