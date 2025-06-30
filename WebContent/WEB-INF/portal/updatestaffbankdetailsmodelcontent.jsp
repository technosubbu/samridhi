<%@page import="com.samridhi.bean.staffs.StaffBean"%>
<%@page import="com.samridhi.service.staffs.StaffsDetailsService"%>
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
            StaffsDetailsService staffDetailsService = new StaffsDetailsService();
            // TODO: Implement this method in your StaffCategoryService
            // It should fetch an StaffCategoryBean object based on the ID.
            List<StaffBean> ll = staffDetailsService.getStaffsDetailsBasedonStaffid(idValue);
            Iterator<StaffBean> itr1 = ll.listIterator();
			while (itr1.hasNext()) {
				StaffBean cb = (StaffBean) itr1.next();
				%>
				<div class="modal-body" id="actualModalFormContent">
			    <input type="hidden" name="hiddenid" id="hiddenid" value="<%= acadIdParam %>"/>
			    <div class="form-group p-0 empname">
                    <label for="empname"><h3> <span style="color:red"><%=cb.getStaffcode()%> - - <%=cb.getStaffname()%></span></h3></label>
                   
                  	</div>
                  	
                     <div>
                     <img src="${pageContext.request.contextPath}/ImageDelivery?file=<%=cb.getStaffphoto() %>"
                     id="<%=cb.getStaffid()%>" alt="Photo Not Available" title="Staff Photo" 
                     class="img-thumbnail" style="width:200px; height:200px;"> 
  			</div>

                    <div class="form-group p-0 accholdname">
                    <label for="accholdname">Account Holder Name</label>
                    <input type="text" class="form-control" id="accholdname" name="accholdname" length="30" required value="<%=cb.getAccholdername() %>">
                  	</div>
                    
                    <div class="form-group">
                    <label for="bankname">Bank Name</label>
                    <input type="text" class="form-control" id="bankname" name="bankname" placeholder="STATE BANK OF INDIA" maxlength="49" title="Enter Staff BANK NAME IN FULL FORM" required value="<%=cb.getBankname() %>">
                  	</div>
                    
                 	<div class="form-group">
                    <label for="accno">Account Number</label>
                    <input type="text" class="form-control" id="accno" name="accno" placeholder="Enter Staff Bank account no." onkeypress="return event.charCode == 46 || (event.charCode >= 48 && event.charCode <= 57)" maxlength="19" title="Enter Staff BANK Acount No" required value="<%=cb.getAccountno() %>">
                  	</div>
		  		 
                    <div class="form-group">
	      			<label for="ifsc">IFSC</label>
		   			<input type="text" class="form-control" id="ifsc" name="ifsc" maxlength="13" title="SBIN000451" placeholder="Enter IFS Code" value="<%=cb.getIfsccode()%>">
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

