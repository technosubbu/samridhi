<%@page import="com.samridhi.service.general.academicclasses.AcademicClassesService"%>
<%@page import="com.google.gson.Gson"%>
<%@page import="java.util.List"%>
<%@page import="java.util.HashMap"%>
<%@page import="java.util.Iterator"%>
<%@page import="com.samridhi.bean.staffs.StaffBean"%>
<%@page import="com.samridhi.service.staffs.StaffsDetailsService"%>
<%@page import="com.samridhi.bean.general.baseclasses.BaseClassBean"%>
<%@page import="com.samridhi.service.general.baseclasses.BaseClassService"%>
<%@page import="com.samridhi.controller.general.imagedelivery.staffphoto.ImageDelivery"%>
<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
    pageEncoding="ISO-8859-1"%>
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1">
<title>Base Classes file</title>
<!-- <link href="https://cdn.datatables.net/1.10.24/css/jquery.dataTables.min.css" 
  rel="stylesheet"  type='text/css'> -->
<!-- <link href="http://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.3.0/css/font-awesome.css" 
  rel="stylesheet"  type='text/css'> -->
 <link rel="stylesheet" href="css/dataTables.bootstrap4.min.css">
  <link rel="stylesheet" href="css/responsive.bootstrap4.min.css">
    <link rel="stylesheet" href="css/sansuriya.css">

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
String message="";
String successMessage="";
String errorMessage="";
String errormessage="";
String umessage="";
String gdelmessage="";
String geterror=request.getParameter("error");
String getmessage = request.getParameter("message");
String updatemessage=request.getParameter("updatemess");
String delmessage=request.getParameter("delmessage");
successMessage = (String) session.getAttribute("successMessage");
errorMessage = (String) session.getAttribute("errorMessage");
if(getmessage!="" & getmessage!=null)
{
	message=getmessage+"  Added Successfully   ............"; 
}
if(geterror!="" & geterror !=null)
{
errormessage=geterror+" Base Class already exist";	
}
if(updatemessage!="" & updatemessage!=null)
{
	umessage="Base Class updated Successfully   ............"; 
	
}
if(updatemessage=="" & updatemessage==null)
{
	message="failed";
}
if (successMessage !=null) {
	message = successMessage;
	session.removeAttribute("successMessage");
}
if (errorMessage !=null) {
	errormessage = errorMessage;
	session.removeAttribute("errorMessage");
}
if(delmessage!="" & delmessage !=null)
{
	gdelmessage="Base Class deleted Successfully";	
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
               
	<div class="row">
          <div class="col-12">
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Assign staff into class</h3>
                
               
      
       
                
<div class="card-tools">
<div class="col" id="assignstaff">
	<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#assignstaff-modal">
                  <i class="fas fa-plus"></i> Assign
                </button>
</div>
</div>

     
            <!-- <div class="card-tools">
<div class="col">
	<div class="btn btn-danger muldeldep" onclick="deldepart()">
                  <i class="fas fa-times"></i> Delete
                </div>
</div>
</div>   -->
     
<!-- <div class="card-tools">
<div class="col">
	<div class="btn btn-info">
                  <i class="fas fa-home"></i><a onclick="javascript:window.location='home.jsp'">Home</a>
                </div>
</div>
</div> -->   
    <!-- /.modal-content -->
        </div>
        <!-- /.modal-dialog -->
      </div>
 			</div>
  
				  
              </div>
<div id="assignstaff-modal" class="modal fade" id="modal-default" data-backdrop="false" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <form method="post" action="">
            	<div class="modal-header">
              <h4 class="modal-title">Assign staff into class</h4>
              <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
              </button>
            </div>
           
            <div class="modal-body">
            
              		<div class="form-group">
							<label for="nonassclassname">Class Name <span>**</span></label> <select
								class="form-control" id="nonassclassname" name="nonassclassname" required
								>
								<option value="">Select Any One</option>
								<%
								BaseClassService ss2 = new BaseClassService();
										
										List<BaseClassBean> sb2 = ss2.getBaseClassesNotInAnyActiveAcademicYear();
										Iterator<BaseClassBean> irb2 = sb2.listIterator();
										while (irb2.hasNext()) {
											BaseClassBean sbd2 = new BaseClassBean();
											sbd2 = (BaseClassBean) irb2.next();
								%>
								<option value="<%=sbd2.getClaid()%>">
									<%=sbd2.getBaseclassname()%></option>
								<%
									}
								%>
							</select>
						</div>
                  <div class="form-group">
							<label for="asstaffname">Staff Name <span>**</span></label> <select
								class="form-control" id="asstaffname" name="asstaffname" required
								onchange="quckentryempphoto(this.value)">
								<option value="">Select Any One</option>
								<%
								StaffsDetailsService ss1 = new StaffsDetailsService();
										String statusvalue = "active";
										List<StaffBean> sb1 = ss1.getTeachingStaffsDetails(statusvalue);
										Iterator<StaffBean> irb = sb1.listIterator();
										while (irb.hasNext()) {
											StaffBean sbd = new StaffBean();
											sbd = (StaffBean) irb.next();
								%>
								<option value="<%=sbd.getStaffid()%>">
									<%=sbd.getStaffname()%></option>
								<%
									}
								%>
							</select>
						</div>
            <div class="form-group">
           <div id="photoget"></div>
           </div>
                  	
             </div>
             
            <div class="modal-footer justify-content-between">
              <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
              <input type="button" class="btn btn-primary" value="Assign" onclick="assignstaffintoclass()">
            </div> 
             </form>
             </div>
             
            </div>
          </div>
      
     
      <%-- <%}%> --%>
     
      <div class="card" id="setstaffwithclass">
              <!-- /.card-header -->
              <div class="card-body table-responsive p-0 empbasic">
                <table id="dataTable" class="table table-head-fixed table-hover text-nowrap" class="display" style="width:100%">
                  <thead>
                    <tr>
                    <th>SI. NO.</th>
                      <!-- <th><input class="checkbox" type="checkbox" id="checkall" value="" title="If you want to tick all the Checkboxes, You must click here..."></th> -->
                      <th>CLASS NAME</th>
						<th>STAFF PHOTO</th>
                      <th>STAFF INCHARGE</th>
                      <th>ACTION</th>
                      </tr>
                  </thead>
                  <tbody id="tbodyid">
                   <%! int x = 1; %>
 					<%int count=0; %>
                  <% String value1=""; 
                  AcademicClassesService ss=new AcademicClassesService();
                  BaseClassBean classBeanValue=new BaseClassBean();
  List<BaseClassBean> l=ss.getAllAllreadyAssignedClasslist(classBeanValue);
Iterator<BaseClassBean> itr=l.listIterator();
while(itr.hasNext())
{
	if(count%2==0){
		BaseClassBean sb=(BaseClassBean)itr.next();
%>
                    <tr>
                    <td><%=x %>.<%x++;%></td>
                     <%-- <td><input class="checkbox" type="checkbox" name="depcheckbox" value="<%=sb.getDepid() %>"></td> --%>
                      <td><%=sb.getBaseclassname() %></td>
                      <TD><img src="${pageContext.request.contextPath}/ImageDelivery?file=<%=sb.getStaffphoto() %>"
                     id="<%=sb.getStaffid()%>" alt="Photo Not Available" title="Staff Photo" 
                     width="80px" height="100px"> </td>
                      <td><%=sb.getStaffname() %></td>
                      <td><button class="btn btn-info updatebaseclassname" id="<%=sb.getSetclaid()%>" data-toggle="modal" data-target="#updatedept-modal">
                  <i class="fas fa-edit"></i> update
                </button>
                <button class="btn btn-warning baseclassnamedelete" id="<%=sb.getSetclaid() %>" onclick="baseclassnamedelete(this.id)">
                  <i class="fas fa-times"></i> delete
                </button></td>
                    </tr>
                   <%}count++; %>
   <% }%>
   <% if(count==0){ %>
   <tr class="empty"><td>No Records Found</td></tr><%}%>
                  </tbody>
                  <%x=1;%>
                </table>
              </div>
              <!-- /.card-body -->
            </div>
            <!-- /.card -->
         <!--  </div>
        </div> -->
        
          <div id="updatedept-modal" class="modal fade" data-backdrop="false" tabindex="-1" aria-hidden="true">
             <%
			String bsaeclaid=request.getParameter("bsaeclaid"); 
             BaseClassService cs=new BaseClassService();
			List<BaseClassBean> ll=cs.getAllBaseClassesList(bsaeclaid);
			Iterator<BaseClassBean> itr1=ll.listIterator();
			while(itr1.hasNext())
			{
				BaseClassBean cb=(BaseClassBean)itr1.next();
				%>        
        <div class="modal-dialog">
          <div class="modal-content">
            <form class="updatedepartment" name="updatedepartment" method="post" action="">
            	<div class="modal-header">
              <h4 class="modal-title">Update Base Classes</h4>
              <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
              </button>
            </div>
 
            <div class="modal-body" id="updatedeptmodal">
          <input type="hidden" name="usbaclaid" id="usbaclaid" value="<%=cb.getClaid()%>"/>
              		<div class="form-group">
                    <label for="utbaseclassname">Base Class</label>
                    <input type="text" class="form-control" id="utbaseclassname" name="utbaseclassname" maxlength="59" title="Enter the Base class name" required value="<%=cb.getBaseclassname()%>">
                 	</div>
                 
                       </div>
            <div class="modal-footer justify-content-between">
              <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
              <input type="button" id="updatedeptbtn" class="btn btn-primary" value="Update" id="update_department" onclick="updatebaseclasses()">
            </div> 
            </form>
             </div>
             </div>
              <%} %> 
            </div>
         
<!-- <script src="js/jquery.dataTables.min.js" type="text/javascript"></script>

<script src="js/dataTables.bootstrap4.min.js" type="text/javascript"></script> -->
	<!-- https://makitweb.com/dynamically-load-content-in-bootstrap-modal-with-ajax/ -->
<!-- https://www.onlyxcodes.com/2018/12/how-to-fetch-data-from-database-in-modal.html -->
<!-- https://stackoverflow.com/questions/13183630/how-to-open-a-bootstrap-modal-window-using-jquery -->
<!-- </form> -->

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
<script>
var contextPath = "${pageContext.request.contextPath}";
</script>
</html>