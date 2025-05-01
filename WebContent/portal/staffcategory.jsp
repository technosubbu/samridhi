<%@page import="com.google.gson.Gson"%>
<%@page import="java.util.List"%>
<%@page import="java.util.HashMap"%>
<%@page import="java.util.Iterator"%>
<%@page import="com.samridhi.bean.general.staffcategory.StaffCategoryBean"%>
<%@page import="com.samridhi.service.general.staffcategory.StaffCategoryService"%>
<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
    pageEncoding="ISO-8859-1"%>
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1">
<title>Staff Category</title>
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
String errormessage="";
String umessage="";
String gdelmessage="";
String geterror=request.getParameter("error");
String getmessage = request.getParameter("message");
String updatemessage=request.getParameter("updatemess");
String delmessage=request.getParameter("delmessage");
if(getmessage!="" & getmessage!=null)
{
	message=getmessage+"  Added Successfully   ............"; 
}
if(geterror!="" & geterror !=null)
{
errormessage=geterror+" staff category already exist";	
}
if(updatemessage!="" & updatemessage!=null)
{
	umessage="Staff Category updated Successfully   ............"; 
	
}
if(updatemessage=="" & updatemessage==null)
{
	message="failed";
}

if(delmessage!="" & delmessage !=null)
{
	gdelmessage="Staff Category deleted Successfully";	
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
                <h3 class="card-title">Staff Category List</h3>
                
               
      
       
                
<div class="card-tools">
<div class="col" id="adddept">
	<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#adddept-modal">
                  <i class="fas fa-plus"></i> Add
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
<div id="adddept-modal" class="modal fade" id="modal-default" data-backdrop="false" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <form class="adddepartment" name="adddepartment" method="post" action="">
            	<div class="modal-header">
              <h4 class="modal-title">Add Staff Category</h4>
              <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
              </button>
            </div>
           
            <div class="modal-body">
            
              		<div class="form-group">
                    <label for="stcatname">Category <span>**</span></label>
                    <input type="text" class="form-control" id="stcatname" name="stcatname" placeholder="Teaching" maxlength="29" title="Enter the proper staff category" required value="">
                 	</div>
                 
                  	<!-- <div class="form-group">
                    <label for="depcode">Department Code</label>
                    <input type="text" class="form-control" id="depcode" name="depcode" placeholder="RBD" title="Enter Department Like RBD" maxlength="5" required value="LA">
                  	</div> -->
                  
                  	<div class="form-group">
                    <label for="description">Description <span>**</span></label>
                    <textarea class="form-control" rows="8" id="description" name="description"  placeholder="ALL TYPE OF TEACHING STAFF" maxlength="99" title="INCLUDING HEAD MASTER" required>DESCRIPTION</textarea>
                    </div>
                  
                    <!-- <div class="form-group">
                        <label>Status</label>
                        <select class="form-control" id="selectstatus" required>
                        <option value="">Select Any One</option>
                          <option value="active">Active</option>
                          <option value="inactive">In-active</option>
                        </select>
                      </div> -->
             </div>
             
            <div class="modal-footer justify-content-between">
              <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
              <input type="button" class="btn btn-primary" value="Add" onclick="addstaffcategory()">
            </div> 
             </form>
             </div>
             
            </div>
          </div>
      
     
      <%-- <%}%> --%>
     
      <div class="card">
              <!-- /.card-header -->
              <div class="card-body table-responsive p-0 empbasic">
                <table id="dataTable" class="table table-head-fixed table-hover text-nowrap" class="display" style="width:100%">
                  <thead>
                    <tr>
                    <th>SI. NO.</th>
                      <!-- <th><input class="checkbox" type="checkbox" id="checkall" value="" title="If you want to tick all the Checkboxes, You must click here..."></th> -->
                      <th>CATEGORY</th>
                      <th>DESCRIPTION</th>
                      <th>STATUS</th>
                      <th>ACTION</th>
                      </tr>
                  </thead>
                  <tbody id="tbodyid">
                   <%! int x = 1; %>
 					<%int count=0; %>
                  <% StaffCategoryService ss=new StaffCategoryService();
  List<StaffCategoryBean> l=ss.getStaffCategoryList();
Iterator<StaffCategoryBean> itr=l.listIterator();
while(itr.hasNext())
{
	if(count%2==0){
		StaffCategoryBean sb=(StaffCategoryBean)itr.next();
%>
                    <tr>
                    <td><%=x %>.<%x++;%></td>
                     <%-- <td><input class="checkbox" type="checkbox" name="depcheckbox" value="<%=sb.getDepid() %>"></td> --%>
                      <td><%=sb.getStaffcategory() %></td>
                      
                      <td><%=sb.getDescription() %></td>
                      <td><span><%=sb.getStatus() %></span></td>
                      <td><button class="btn btn-info updatestaffcategory" id="<%=sb.getStcatid()%>" data-toggle="modal" data-target="#updatedept-modal">
                  <i class="fas fa-edit"></i> update
                </button>
                <button class="btn btn-warning staffcategorydelete" id="<%=sb.getStcatid() %>" onclick="staffcategorydelete(this.id)">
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
			String stcatid=request.getParameter("stcatid"); 
             StaffCategoryService cs=new StaffCategoryService();
			List<StaffCategoryBean> ll=cs.getStaffcategoryDetail(stcatid);
			Iterator<StaffCategoryBean> itr1=ll.listIterator();
			while(itr1.hasNext())
			{
				StaffCategoryBean cb=(StaffCategoryBean)itr1.next();
				%>        
        <div class="modal-dialog">
          <div class="modal-content">
            <form class="updatedepartment" name="updatedepartment" method="post" action="">
            	<div class="modal-header">
              <h4 class="modal-title">Update Staff Category</h4>
              <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
              </button>
            </div>
 
            <div class="modal-body" id="updatedeptmodal">
          <input type="hidden" name="ustcatid" id="ustcatid" value="<%=cb.getStcatid()%>"/>
              		<div class="form-group">
                    <label for="ustcatname">Staff Category</label>
                    <input type="text" class="form-control" id="ustcatname" name="ustcatname" maxlength="29" title="Enter the Staff Category" required value="<%=cb.getStaffcategory()%>">
                 	</div>
                 
                  	<%-- <div class="form-group">
                    <label for="udepcode">Department Code</label>
                    <input type="text" class="form-control" id="udepcode" name="depcode" title="Enter Department CODE" maxlength="5" required value="<%=cb.getDepcode()%>">
                  	</div> --%>
                  
                  	<div class="form-group">
                    <label for="udescription">Description</label>
                    <textarea class="form-control" rows="3" id="udescription" name="description"   maxlength="99"  required><%=cb.getDescription() %></textarea>
                    </div>
                  
                  <div class="form-group">
	      <label for="status">Previous Status</label>
		
	      <input type="text" class="form-control" id="status" name="status" disabled="disabled" title="Status" value="<%=cb.getStatus()%>">
		</div>
		
	    
                  
                    <div class="form-group">
                        <label>Status</label>
                        <select class="form-control" id="uselectstatus" required>
                        <option value="">Select Any One</option>
                          <option value="active">Active</option>
                          <option value="inactive">In-active</option>
                        </select>
                      </div>
             </div>
            <div class="modal-footer justify-content-between">
              <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
              <input type="button" id="updatedeptbtn" class="btn btn-primary" value="Update" id="update_department" onclick="updatestaffcategory()">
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
</html>