<%-- File: /WEB-INF/jsp/partials/updateAcademicYearModalContent.jsp --%>
<%-- This JSP is intended to be included as partial HTML content via AJAX --%>
<%-- It should NOT contain <html>, <head>, or <body> tags --%>

<%@page import="com.samridhi.bean.general.baseclasses.BaseClassBean"%>
<%@page import="com.samridhi.service.general.baseclasses.BaseClassService"%>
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
            BaseClassService baseClassService = new BaseClassService();
            // TODO: Implement this method in your StaffCategoryService
            // It should fetch an StaffCategoryBean object based on the ID.
            List<BaseClassBean> ll = baseClassService.getAllBaseClassesList(idValue);
            Iterator<BaseClassBean> itr1 = ll.listIterator();
			while (itr1.hasNext()) {
				BaseClassBean cb = (BaseClassBean) itr1.next();
				%>
				<div class="modal-body" id="actualModalFormContent">
			    <input type="hidden" name="hiddenid" id="hiddenid" value="<%= acadIdParam %>"/>
			    <div class="form-group">
                    <label for="utbaseclassname">Base Class</label>
                    <input type="text" class="form-control" id="utbaseclassname" name="utbaseclassname" maxlength="59" title="Enter the Base class name" required value="<%=cb.getBaseclassname()%>">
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

