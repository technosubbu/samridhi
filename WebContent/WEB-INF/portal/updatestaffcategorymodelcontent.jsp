<%-- File: /WEB-INF/jsp/partials/updateAcademicYearModalContent.jsp --%>
<%-- This JSP is intended to be included as partial HTML content via AJAX --%>
<%-- It should NOT contain <html>, <head>, or <body> tags --%>

<%@page import="java.util.Iterator"%>
<%@page import="java.util.List"%>
<%@page import="com.samridhi.bean.general.staffcategory.StaffCategoryBean"%>
<%@page import="com.samridhi.service.general.staffcategory.StaffCategoryService"%>
<%@ page language="java" contentType="text/html; charset=ISO-8859-1" pageEncoding="ISO-8859-1"%>

<%
    // Retrieve the academic year ID passed from the AJAX request
    // It's passed as a request attribute from the servlet
    String acadIdParam = (String) request.getAttribute("upacaid");
String currentAcayear =  "";
String currentDescription =  "";
String currentStatus = "";
String hiddenAcadId =  "";
    

    // It's crucial to fetch the specific academic year details from your database
    // based on the acadIdParam to pre-fill the form fields.
    if (acadIdParam != null && !acadIdParam.isEmpty()) {
        try {
            String idValue = acadIdParam;
            StaffCategoryService StaffCategoryService = new StaffCategoryService();
            // TODO: Implement this method in your StaffCategoryService
            // It should fetch an StaffCategoryBean object based on the ID.
            List<StaffCategoryBean> ll = StaffCategoryService.getStaffcategoryDetail(idValue);
            Iterator<StaffCategoryBean> itr1 = ll.listIterator();
			while (itr1.hasNext()) {
				StaffCategoryBean cb = (StaffCategoryBean) itr1.next();
				%>
				<div class="modal-body" id="actualModalFormContent">
			    <input type="hidden" name="hiddenid" id="hiddenid" value="<%= acadIdParam %>"/>
			    <div class="form-group">
			        <label for="ustcatname">Staff Category</label>
			        <input type="text" class="form-control" id="ustcatname" name="ustcatname" maxlength="30" title="Enter Staff category" required value="<%= cb.getStaffcategory()%>">
			    </div>
			   
			    <div class="form-group">
			        <label for="udescription">Description</label>
			        <textarea class="form-control" rows="3" id="udescription" name="description" maxlength="90" required><%= cb.getDescription() %></textarea>
			    </div>
			    <%-- <div class="form-group">
			        <label for="status">Previous Status</label>
			        <input type="text" class="form-control" id="status" name="status" disabled="disabled" title="Status" value="<%= cb.getStatus() %>">
			    </div>
			    <div class="form-group">
			        <label>Status</label>
			        <select class="form-control" id="uselectstatus" name="uselectstatus" required> Added name attribute for form submission
			            <option value="">Select Any One</option>
			            <option value="active">Active</option>
			            <option value="inactive">In-active</option>
			        </select>
			    </div> --%>
			    
			    <div class="form-group">
    <label for="statusField">Status</label>
    <div id="statusContainer">
        <input type="text" class="form-control status-display" id="statusField" name="status"
               value="<%= cb.getStatus() %>" readonly title="Click to change status">

        <select class="form-control status-edit" id="selectStatusDropdown" name="selectedStatus" style="display: none;">
            <option value="">Select Any One</option>
            <option value="active">Active</option>
            <option value="inactive">In-active</option>
        </select>
        <input type="hidden" id="originalStatusValue" value="<%= cb.getStatus() %>">
    </div>
</div>
			</div>
				
				<%
				
				
			}
			
        }
         catch (Exception e) { // Catch other potential service errors
            System.err.println("Error fetching Staff category: " + e.getMessage());
        }
    }

    
%>

