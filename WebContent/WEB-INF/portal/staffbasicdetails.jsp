<%@ page import="java.io.File" %> <%-- Add this import for java.io.File --%>
<%@ page import="java.net.URLEncoder" %> <%-- Add this for URLEncoder --%>

<%@page import="com.google.gson.Gson"%>
<%@page import="java.util.List"%>
<%@page import="java.util.HashMap"%>
<%@page import="java.util.Iterator"%>

<%@page import="com.samridhi.bean.staffs.StaffBean"%>
<%@page import="com.samridhi.service.staffs.StaffsDetailsService"%>

<%@page import="com.samridhi.service.general.staffcategory.StaffCategoryService"%>
<%@page import="com.samridhi.bean.general.staffcategory.StaffCategoryBean"%>


<%@page import="com.samridhi.bean.general.village.VillageNameBean"%>
<%@page import="com.samridhi.service.general.village.VillageNameService"%>
<%@page import="com.samridhi.controller.general.imagedelivery.staffphoto.ImageDelivery"%>
<%@page import="java.util.ArrayList"%>
<%@page import="java.util.Iterator"%>
<%@page import="java.util.List"%>
<%@page import="java.io.File"%>
<%@page import="java.io.FileInputStream"%>
<%@page import="java.io.FileNotFoundException"%>

<%@page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1">
<title>Staff's Basic Details</title>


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
		if ((session.getAttribute("uname")) != null) {
	%>
	<%
		String user = (String) session.getAttribute("uname");
			/* out.println(user); */
			String userName = null;
			String sessionID = null;
			Cookie[] cookies = request.getCookies();
			if (cookies != null) {
				for (Cookie cookie : cookies) {
					if (cookie.getName().equals("uname"))
						userName = cookie.getValue();
					if (cookie.getName().equals("JSESSIONID"))
						sessionID = cookie.getValue();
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
			errormessage=geterror+" staff already exist";	
			}
			if(updatemessage!="" & updatemessage!=null)
			{
				umessage="Staff updated Successfully   ............"; 
				
			}
			if(updatemessage=="" & updatemessage==null)
			{
				message="failed";
			}

			if(delmessage!="" & delmessage !=null)
			{
				gdelmessage="Staff deleted Successfully";	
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
	

	<%
		if (message != "") {
	%>
	<div class="alert alert-success" id="success-alert">
		<button type="button" class="close" data-dismiss="alert">x</button>
		<strong>Success! </strong>
		<%=message%>
	</div>
	<%
		}
	%>

	<%
		if (errormessage != "") {
	%>
	<div class="alert alert-warning" id="warning-alert">
		<button type="button" class="close" data-dismiss="alert">x</button>
		<strong>Warning! </strong>
		<%=errormessage%>
	</div>
	<%
		}
	%>

	<%
		if (umessage != "") {
	%>
	<div class="alert alert-info" id="info-alert">
		<button type="button" class="close" data-dismiss="alert">x</button>
		<strong>Info! </strong>
		<%=umessage%>
	</div>
	<%
		}
	%>

	<%
		if (gdelmessage != "") {
	%>
	<div class="alert alert-danger" id="danger-alert">
		<button type="button" class="close" data-dismiss="alert">x</button>
		<strong>Info! </strong>
		<%=gdelmessage%>
	</div>
	<%
		}
	%>

<% if (delmessage!="") {%>
   <div class="alert alert-danger" id="danger-alert">
<button type="button" class="close" data-dismiss="alert">x</button>
  <strong>Info! </strong> <%= delmessage %>
</div>
   <% } %>

	<div id="addempdetails-modal" class="modal fade" id="modal-default"
		data-backdrop="false" tabindex="-1" aria-hidden="true">
		<div class="modal-dialog">
			<div class="modal-content">
				<form method="post" id="empaddform" name="empaddform"
					autocomplete="off" enctype="multipart/form-data">
					<div class="modal-header">
						<h4 class="modal-title">Add Staff's Personal details</h4>
						<button type="button" class="close" data-dismiss="modal"
							aria-label="Close">
							<span aria-hidden="true">&times;</span>
						</button>
					</div>

					<div class="modal-body">
					
					<div class="form-group">
									<label for="staffphotoattachmentfile">Staff Photo</label> <input
										type="file" class="form-control" id="staffphotoattachmentfile"
										name="staffphotoattachmentfile" accept="image/png, image/jpeg,image/jpg" onchange="staffimageadd()"
										required>
								</div>
					
						<div class="form-group">
							<label for="staffcate">Staff Category</label> <select
								class="form-control" id="staffcate" name="staffcate" required
								onchange="getstaffcode()">
								<option value="">Select Any One</option>
								<%
								StaffCategoryService ss = new StaffCategoryService();
										String statusvalue = "active";
										List<StaffCategoryBean> sb = ss.getActiveStaffCategoryList(statusvalue);
										Iterator<StaffCategoryBean> irb = sb.listIterator();
										while (irb.hasNext()) {
											StaffCategoryBean sbd = new StaffCategoryBean();
											sbd = (StaffCategoryBean) irb.next();
								%>
								<option value="<%=sbd.getStcatid()%>">
									<%=sbd.getStaffcategory()%></option>
								<%
									}
								%>
							</select>
						</div>

						<div class="form-group p-0 gstaffcode">
							<label for="gstaffcode">Staff Code</label> <input type="text"
								class="form-control" id="gstaffcode" name="gstaffcode" required
								value="">
						</div>

						<div class="form-group">
							<label for="staffname">Staff Name</label> <input type="text"
								class="form-control" id="staffname" name="staffname"
								placeholder="Staff Name" maxlength="49"
								title="Enter Staff Name follow with initial" required
								value="">
						</div>
						<div class="row">
							<div class="col-sm-6">
								<div class="form-group">
									<label for="edate">Date of Birth</label> <input type="date"
										class="form-control" id="edate" name="edate"
										title="Enter date of birth" value="">
								</div>
							</div>
							<div class="col-sm-6">
								<div class="form-group">
									<label for="gender">Gender</label> <select id="gender"
										name="gender" class="form-control"
										title="Select any one Gender">
										<option value="">Select any one</option>
										<option value="male">Male</option>
										<option value="female">Female</option>
										<option value="transgender">Transgender</option>
									</select>
								</div>
							</div>
						</div>
						<div class="row">
							<div class="col-sm-6">
								<div class="form-group">
									<label for="fathername">Father name</label> <input type="text"
										class="form-control" id="fathername" name="fathername"
										maxlength="19" title="Enter Father Name"
										placeholder="Father Name" value="">
								</div>
							</div>
							<div class="col-sm-6">
								<div class="form-group">
									<label for="mothername">Mother name</label> <input type="text"
										class="form-control" id="mothername" name="mothername"
										maxlength="19" title="Enter Mother Name"
										placeholder="Mother Name" value="">
								</div>
							</div>
						</div>
						<div class="row">
							<div class="col-sm-6">
								<div class="form-group ">
									<label for="maritsta">Marital Status</label> <select
										class="form-control" id="maritsta" name="maritsta" onchange="maristachange()" required>
										<option value="">Select Any One</option>
										<option value="married">Married</option>
										<option value="unmarried">Unmarried</option>
									</select>
								</div>
							</div>
							<div class="col-sm-6">
								<div class="form-group p-0 spousename">
									<label for="spousename">Spouse Name</label> <input type="text"
										class="form-control" id="spousename" name="spousename"
										placeholder="Enter Spouse Name (Husband / Wife)"
										maxlength="29" title="Enter Student Spouse Name" required
										value="">
								</div>
							</div>
						</div>

						<div class="form-group">
							<label for="blood">Blood Group</label> <select id="blood"
								name="blood" class="form-control"
								title="Select any one Blood Group" onchange=valuegetvalue()>
								<option disabled="disabled" selected="selected" value="">Select
									any one</option>
								<option value="A+ve">A+ve</option>
								<option value="A-ve">A-ve</option>
								<option value="B+ve">B+ve</option>
								<option value="B-ve">B-ve</option>
								<option value="AB+ve">AB+ve</option>
								<option value="AB-ve">AB-ve</option>
								<option value="O+ve">O+ve</option>
								<option value="O-ve">O-ve</option>
							</select>

						</div>
						<div class="row">
							<div class="col-sm-6">
								<div class="form-group">
									<label for="empmob">Staff Phone No.</label> <input
										type="text" class="form-control" id="empmob" name="empmob"
										maxlength="10" title="Enter Staff Phone No. Digits only"
										placeholder="Staff Phone No." value="">
								</div>
							</div>
							<div class="col-sm-6">
								<div class="form-group">
									<label for="empmoba">Staff Alternate Phone No.</label> <input
										type="text" class="form-control" id="empmoba" name="empmoba"
										maxlength="10" title="Enter Staff Phone No. Digits only"
										placeholder="Staff Phone No." value="">
								</div>
							</div>
						</div>
						<div class="form-group">
							<label for="commadd">Communicate Address</label>
							<textarea class="form-control" id="commadd" name="commadd"
								rows="3" maxlength="199"></textarea>
						</div>

						<div class="form-group">
							<label for="permaadd">Permenant Address</label>
							<textarea class="form-control" id="permaadd" name="permaadd"
								rows="3" maxlength="199"></textarea>
						</div>
						<div class="row">
							<div class="col-sm-6">
								<div class="form-group">
									<label for="getvillage">Area Name</label> <select
										class="form-control" id="getvillage" name="getvillage" required>
										<option value="">Select Any One</option>

										<%
											VillageNameService ss2 = new VillageNameService();
												String statusvalue1 = "active";
												List<VillageNameBean> sb2 = ss2.getActiveVillageList(statusvalue1);
												Iterator<VillageNameBean> irb1 = sb2.listIterator();
												while (irb1.hasNext()) {
													VillageNameBean sbd2 = new VillageNameBean();
													sbd2 = (VillageNameBean) irb1.next();
										%>
										<option value="<%=sbd2.getVillid()%>">
											<%=sbd2.getVillagename()%></option>
										<%
											}
										%>
									</select>
								</div>

							</div>

							<div class="col-sm-6">
								<div class="form-group">
									<label for="dateofjoin">Date of Join</label> <input type="date"
										class="form-control" id="dateofjoin" name="dateofjoin"
										title="Enter date of join" value="">
								</div>
							</div>
						</div>
						<div class="row">
							<div class="col-sm-6">

								<div class="form-group">
									<label for="aatharno">Staff Aadhaar No.</label> <input
										type="number" class="form-control" id="aatharno" name="aatharno"
										placeholder="Enter Staff Aadhaar no" maxlength="12"
										title="Enter Staff Aadhaar no" required value="">
								</div>
							</div>
							<div class="col-sm-6">
								<div class="form-group">
									<label for="pan">PAN No.</label> <input type="text"
										class="form-control" id="pan" name="pan"
										placeholder="Enter Staff pan no" maxlength="10"
										title="Enter Staff pan no" required value="">
								</div>

							</div>
						</div>
					</div>
					<div class="modal-footer justify-content-between">
						<button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
						<input type="button" class="btn btn-primary" onclick="addempdetails()" value="Add">
						<!-- onclick="addstaffdetail()" -->
					</div>
				</form>
			</div>
		</div>

	</div>
<section class="content">
     <!--  <div class="container-fluid"> -->
        <!-- Small boxes (Stat box) -->
        <div class="row">
          
	<div class="col-12">
		<div class="card">
			<div class="card-header">
				<h3 class="card-title">Staff's Personal Details <b> (Teaching) </b></h3>
				<!-- <div class="card-tools">
<div class="col">
	<div class="btn btn-info">
                  <i class="fas fa-home"></i><a onclick="javascript:window.location='home.jsp'">Home</a>
                </div>
</div>
</div>  -->
				<div class="card-tools">
					<button type="button" class="btn btn-tool"
						data-card-widget="collapse" title="Collapse">
						<i class="fas fa-minus"></i>
					</button>
					<button type="button" class="btn btn-tool"
						data-card-widget="remove" title="Remove">
						<i class="fas fa-times"></i>
					</button>
				</div>
				<div class="card-tools">
					<div class="col">
						<div class="btn btn-light">
							<i class="fas fa-file-excel"></i> <a
								onclick="location.href='StaffsPersonalDetails'">EXCEL</a>
						</div>
					</div>
				</div>

				<!-- <div class="card-tools">
				  <div class="col">
                  <div class="input-group input-group-sm" style="width: 200px;">
                    <input type="text" name="table_search" id="inputvalue" class="form-control float-right" placeholder="Search">
                  </div>
    			</div>
                </div> -->

				<div class="card-tools">
					<div class="col" id="addstudentform">
						<button type="button" class="btn btn-primary" data-toggle="modal"
							data-target="#addempdetails-modal">
							<!-- addstudentdetails-modal -->
							<i class="fas fa-plus"></i> Add
						</button>
					</div>
				</div>
				<!-- <div class="card-tools">
<div class="col">
	
	<div class="btn btn-light">
                  <i class="fas fa-file-pdf"></i> <a onclick="location.href='ExportFacToPDF'">PDF</a>
                </div>
	</div>
</div> -->

				<!-- <div class="card-tools">
					<div class="col">
						<div class="btn btn-light">
							<i class="fas fa-file-excel"></i> <a
								onclick="location.href='EmployeeExcel'">EXCEL</a>
						</div>
					</div>
				</div> -->

				<!-- <div class="card-tools">
				  <div class="col">
                  <div class="input-group input-group-sm" style="width: 200px;">
                    <input type="text" name="table_search" id="inputvalue" class="form-control float-right" placeholder="Search">
                  </div>
    			</div>
                </div> -->

				<!-- <div class="card-tools">
					<div class="col" id="addstudentform">
						<button type="button" class="btn btn-primary" data-toggle="modal"
							data-target="#addempdetails-modal">
							addstudentdetails-modal
							<i class="fas fa-plus"></i> Add
						</button>
					</div>
				</div> -->

				<!-- <div class="card-tools">
<div class="col">
	<div class="btn btn-danger muldelstudetails">
                  <i class="fas fa-times"></i> Delete
                </div>
</div>
</div>  -->
			</div>
			<div class="card-body table-responsive p-0 empbasic">
				<table id="dataTable"
					class="table table-head-fixed table-hover text-nowrap"
					class="display" style="width: 100%">
					<thead>
						<tr>
							<th>SI. NO.</th>
							<!--   <th>iii</th> -->
							<th>STAFF ID</th>
							<th>PHOTO</th>
							<th>EMPLOYEE NAME</th>
							<th>PHONE NO</th>
							<th>VILLAGE</th>
							<th>ACTION</th>
						</tr>
					</thead>

					<tbody id="tbodyid">
						<%!int x1 = 1;%>
						<%
							int count1 = 0;
						%>
						<%
							StaffsDetailsService ss1 = new StaffsDetailsService();
								//String str=request.getParameter("status");
								//out.println("value "+str);
								//String status=(str.equals("inactive"))?"inactive":"active";
								String status = "active";
								List<StaffBean> l = ss1.getTeachingStaffsDetails(status);
								
								Iterator<StaffBean> itr5 = l.listIterator();
								while (itr5.hasNext()) {
									if (count1 % 2 == 0) {
										StaffBean sb3 = (StaffBean) itr5.next();
						%>
						<tr>
							<td><%=x1%>.<%
								x1++;
							
							String fullPhotoPath = sb3.getStaffphoto();
			                String photoFileName = ""; // Default to empty string

			                // --- Step 2: Extract just the filename from the full path ---
			                if (fullPhotoPath != null && !fullPhotoPath.isEmpty()) {
			                    photoFileName = new File(fullPhotoPath).getName();
			                }
							
							%></td>
							<%-- <td><input class="radio" type="radio" name="studetailcheckbox" value="<%=sb1.getEmpid()%>"/></td> --%>
							<td><%=sb3.getStaffcode()%></td>
							
								<td class="pop">
												
															
			
                <%-- <img src="${pageContext.request.contextPath}/ImageDelivery?file=staffphotoTE8.jpg"  old code is --%>
                <img src="${pageContext.request.contextPath}/ImageDelivery?file=<%=sb3.getStaffphoto() %>"
                     id="<%=sb3.getStaffid()%>" alt="Photo Not Available" title="Staff Photo" 
                     width="100px" height="100px"> 
                    
                     <%-- Added onerror for a placeholder if image fails to load --%>
            
								
								
								
								</td>
							<!--  style="border-radius: 50%;" -->
							<td><%=sb3.getStaffname()%></td>
							<td><%=sb3.getStaffcontactno()%></td>
							<td><%=sb3.getVillagename()%></td>

							<td><button type="button" class="btn btn-info"
									id="<%=sb3.getStaffid()%>" data-toggle="modal"
									 onclick="openupdatestaffstaffpersonal(this.id)">
									<i class="fas fa-edit"></i> update
								</button>
								<button class="btn btn-warning delempdetailvalue"
									id="<%=sb3.getStaffid()%>" onclick="deleteempdetails(this.id)">
									<i class="fas fa-times"></i> delete
								</button>
								<%-- <button type="button" class="btn btn-danger quitempmo"
									id="<%=sb3.getStaffid()%>" onclick="quitemployee(this.id)">
									<i class="fas fa-edit"></i> quit
								</button> --%></td>
						</tr>
						<%
							}
									count1++;
						%>
						<%
							}
						%>
						<%
							if (count1 == 0) {
						%>
						<tr class="empty">
							<td colspan="9">No Records Found</td>
						</tr>
						<%
							}
						%>
					</tbody>
					<%
						x1 = 1;
					%>

				</table>
			</div>

		</div>
	</div>
	</div>
	</section>
     
        <section class="content">
     
        <div class="row">
          
	<div class="col-12">
          
	
		<div class="card">
			<div class="card-header">
				<h3 class="card-title">Staff's Personal Details <b>(Non Teaching)</b></h3>
				<!-- <div class="card-tools">
<div class="col">
	<div class="btn btn-info">
                  <i class="fas fa-home"></i><a onclick="javascript:window.location='home.jsp'">Home</a>
                </div>
</div>
</div>  -->
				<div class="card-tools">
					<button type="button" class="btn btn-tool"
						data-card-widget="collapse" title="Collapse">
						<i class="fas fa-minus"></i>
					</button>
					<button type="button" class="btn btn-tool"
						data-card-widget="remove" title="Remove">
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

				<!-- <div class="card-tools">
					<div class="col">
						<div class="btn btn-light">
							<i class="fas fa-file-excel"></i> <a
								onclick="location.href='EmployeeExcel'">EXCEL</a>
						</div>
					</div>
				</div>

				<div class="card-tools">
				  <div class="col">
                  <div class="input-group input-group-sm" style="width: 200px;">
                    <input type="text" name="table_search" id="inputvalue" class="form-control float-right" placeholder="Search">
                  </div>
    			</div>
                </div>

				<div class="card-tools">
					<div class="col" id="addstudentform">
						<button type="button" class="btn btn-primary" data-toggle="modal"
							data-target="#addempdetails-modal">
							addstudentdetails-modal
							<i class="fas fa-plus"></i> Add
						</button>
					</div>
				</div>
 -->
				<!-- <div class="card-tools">
<div class="col">
	<div class="btn btn-danger muldelstudetails">
                  <i class="fas fa-times"></i> Delete
                </div>
</div>
</div>  -->
			</div>
			<div class="card-body table-responsive p-0 empbasic">
				<table id="dataTable"
					class="table table-head-fixed table-hover text-nowrap"
					class="display" style="width: 100%">
					<thead>
						<tr>
							<th>SI. NO.</th>
							<!--   <th>iii</th> -->
							<th>STAFF ID</th>
							<th>PHOTO</th>
							<th>STAFF NAME</th>
							<th>PHONE NO</th>
							<th>VILLAGE</th>
							<th>ACTION</th>
						</tr>
					</thead>

					<tbody id="tbodyid">
						<%!int x = 1;%>
						<%
							int count = 0;
						%>
						<%
							StaffsDetailsService ss3 = new StaffsDetailsService();
								//String str=request.getParameter("status");
								//out.println("value "+str);
								//String status=(str.equals("inactive"))?"inactive":"active";
								String status1 = "active";
								List<StaffBean> l2 = ss3.getNonTeachingStaffsDetails(status1);
								
								Iterator<StaffBean> itr3 = l2.listIterator();
								while (itr3.hasNext()) {
									if (count % 2 == 0) {
										StaffBean sb1 = (StaffBean) itr3.next();
						%>
						<tr>
							<td><%=x%>.<%
								x++;
							%></td>
							<%-- <td><input class="radio" type="radio" name="studetailcheckbox" value="<%=sb1.getEmpid()%>"/></td> --%>
							<td><%=sb1.getStaffcode()%></td>
							
								<td class="pop">
								<img src="${pageContext.request.contextPath}/ImageDelivery?file=<%=sb1.getStaffphoto() %>"
                     id="<%=sb1.getStaffid()%>" alt="Photo Not Available" title="Staff Photo" 
                     width="100px" height="100px"> </td>
							<!--  style="border-radius: 50%;" -->
							<td><%=sb1.getStaffname()%></td>
							<td><%=sb1.getStaffcontactno()%></td>
							<td><%=sb1.getVillagename()%></td>

							<td><button type="button" class="btn btn-info editstaffform"
									id="<%=sb1.getStaffid()%>" data-toggle="modal"
									 onclick="openupdatestaffstaffpersonal(this.id)">
									<i class="fas fa-edit"></i> update
								</button>
								<button class="btn btn-warning delempdetailvalue"
									id="<%=sb1.getStaffid()%>" onclick="deleteempdetails(this.id)">
									<i class="fas fa-times"></i> delete
								</button>
								<button type="button" class="btn btn-danger quitempmo"
									id="<%=sb1.getStaffid()%>" onclick="quitemployee(this.id)">
									<i class="fas fa-edit"></i> quit
								</button></td>
						</tr>
						<%
							}
									count++;
						%>
						<%
							}
						%>
						<%
							if (count == 0) {
						%>
						<tr class="empty">
							<td colspan="9">No Records Found</td>
						</tr>
						<%
							}
						%>
					</tbody>
					<%
						x = 1;
					%>

				</table>
			</div>

		</div>
	</div>
	
</div>
</section>
	<div id="contentupdate-modal" class="modal fade" data-backdrop="false"
		aria-hidden="true" tabindex="-1" role="dialog">
		
		<div class="modal-dialog">
			<div class="modal-content">
				<form id="admitstaffupdateform" method="post" autocomplete="off">
					<div class="modal-header">
						<h4 class="modal-title">Update Staff</h4>
						<button type="button" class="close" data-dismiss="modal"
							aria-label="Close">
							<span aria-hidden="true">&times;</span>
						</button>
					</div>

					<div class="modal-body" id="contentupdatebody">
						
					</div>
					<div class="modal-footer justify-content-between">
						<button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
						<input type="submit" class="btn btn-primary" value="Update"  >
					</div>
				</form>
			</div>
		</div>
		
	</div>

	<%-- <div id="quitempmodal" class="modal hide fade" data-backdrop="false"  aria-hidden="true" tabindex="-1" role="dialog">
<%

String empvalget=empidval;
EmployeeDetailsService cs2=new EmployeeDetailsService();
List<StaffBean> ll2=cs2.getEmployeeDetail(empvalget);
%>
<%
Iterator<StaffBean> itr2=ll2.listIterator();
while(itr2.hasNext())
{
	StaffBean cb1=(StaffBean)itr2.next();
%>       
        <div class="modal-dialog">
          <div class="modal-content">
            <form id="quitempform" method="post" autocomplete="off">
            	<div class="modal-header">
              <h4 class="modal-title">Quit Staff</h4>
              <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
              </button>
            </div>
 
            <div class="modal-body">
            <input type="text" name="uempidval" id="uempidval" value="<%=empidval%>"/>hidden
            <div class="ml-2 col-sm-6 form-group">
<!--   <div id="msg"></div> -->
  
    <input type="file" name="img[]" class="imgfile" accept="image/*" style="visibility: hidden;
  position: absolute;">
    <div class="input-group my-3">
<!--       <input type="text" class="form-control" disabled placeholder="Upload File" id="file"> -->
      <div >
  <img src="data:image/jpeg;base64,<%=cb1.getEmppath()%>" alt="image" id="preview" class="img-thumbnail" style="width:200px; height:200px;"/>
</div>
      
    </div>
    </div>
             <div class="form-group">
                    <label>Staff Code</label>
                    <input type="text" class="form-control" disabled="disabled" readonly value="<%=cb1.getEmpcode()%> "readonly>
                  	</div>
            
            
            		<div class="form-group">
                        <label for="uempname">Staff Name</label>
                        <input type="text" class="form-control"  value="<%=cb1.getEmployeename() %>" readonly id="uempname" name="uempname">
                    </div>
                    
                    
            
             <div class="form-group">
                    <label for="umobno">Mobile No</label>
                    <input type="text" class="form-control" id="umobno" name="umobno" readonly value="<%=cb1.getMobileno()%>">
                  	</div>
            
              		
                    
                   <div class="form-group">
	    <label for="ucommadd">Communicate Address</label>
		<textarea class="form-control" id="ucommadd" name="ucommadd" rows="3" readonly maxlength="199"><%=cb1.getCorresaddress()%></textarea>
		</div>
		
		
            
             <div class="form-group">
                    <label for="uvillage">Village</label>
                    <input type="text" class="form-control" readonly disabled="disabled" value="<%=cb1.getVillage()%>">
                  	</div>
            
              		<div class="form-group">
                    <label for="udoj">DOJ</label>
                    <input type="text" class="form-control" readonly value="<%=cb1.getDateofjoin()%>" id="udoj" name="udoj">
                  	</div>
                  
         			   	<div class="form-group">
	    		<label for="reason">REASON</label>
				<textarea class="form-control" id="reason" name="reason" rows="3" maxlength="490"></textarea>
				</div>
	    
	    	     </div>
            <div class="modal-footer justify-content-between">
              <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
              <input type="submit" class="btn btn-primary" value="Quit">
            </div> 
            </form>
             </div>
             </div>
               <%} %>
            </div> --%>

	<%
		} else {

			HttpSession session1 = request.getSession();
			session1.removeAttribute("uname");
			System.out.println("Employement management User=" + session1.getAttribute("uname"));
			session1.invalidate();
			response.sendRedirect(request.getContextPath() + "/index.html");

		}
	%>
</body>

<script src="js/jquery.dataTables.min.js"></script>
<script src="js/dataTables.bootstrap4.min.js"></script>
<script src="js/dataTables.responsive.min.js"></script>
<script src="js/responsive.bootstrap4.min.js"></script>

<script src="js/jquery-validation/jquery.validate.js"
	type="text/javascript"></script>
<script src="js/jquery-validation/jquery.validate.min.js"
	type="text/javascript"></script>
<script src="js/jquery-validation/additional-methods.js"
	type="text/javascript"></script>
<script src="js/client.js" type="text/javascript"></script>

</html>