<%-- File: /WEB-INF/jsp/partials/updateAcademicYearModalContent.jsp --%>
<%-- This JSP is intended to be included as partial HTML content via AJAX --%>
<%-- It should NOT contain <html>, <head>, or <body> tags --%>

<%@page import="java.util.Iterator"%>
<%@page import="java.util.List"%>
<%@page import="com.samridhi.bean.general.village.VillageNameBean"%>
<%@page import="com.samridhi.service.general.village.VillageNameService"%>
<%@ page language="java" contentType="text/html; charset=ISO-8859-1" pageEncoding="ISO-8859-1"%>

<%
    // Retrieve the academic year ID passed from the AJAX request
    // It's passed as a request attribute from the servlet
    String acadIdParam = (String) request.getAttribute("upacaid");
String currentAcayear =  "";
String currentDescription =  "";
String currentStatus = "";
String hiddenAcadId =  "";
    VillageNameBean academicYear = null;

    // It's crucial to fetch the specific academic year details from your database
    // based on the acadIdParam to pre-fill the form fields.
    if (acadIdParam != null && !acadIdParam.isEmpty()) {
        try {
            String acadId = acadIdParam;
            VillageNameService VillageNameService = new VillageNameService();
            // TODO: Implement this method in your VillageNameService
            // It should fetch an VillageNameBean object based on the ID.
            List<VillageNameBean> ll = VillageNameService.getVillageDetail(acadId);
            Iterator<VillageNameBean> itr1 = ll.listIterator();
			while (itr1.hasNext()) {
				VillageNameBean cb = (VillageNameBean) itr1.next();
				%>
				<div class="modal-body" id="actualModalFormContent">
			    <input type="hidden" name="depid" id="udepid" value="<%= acadIdParam %>"/>
			    <div class="form-group">
			        <label for="uabbre">Village / Town Name</label>
			        <input type="text" class="form-control" id="uabbre" name="abbre" maxlength="50" title="Enter Village name" required value="<%= cb.getVillagename() %>">
			    </div>
			    <div class="form-group">
			        <label for="uareatype">Area Type</label>
			        <input type="text" class="form-control" id="uareatype" name="uareatype" maxlength="50" title="Enter Area Type" required value="<%= cb.getAreatype() %>">
			    </div>
			    <div class="form-group">
			        <label for="udescription">Description</label>
			        <textarea class="form-control" rows="3" id="udescription" name="description" maxlength="29" required><%= cb.getDescription() %></textarea>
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
            System.err.println("Error fetching Village or town modal: " + e.getMessage());
        }
    }

    
%>

