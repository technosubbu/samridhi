<%-- File: /WEB-INF/jsp/partials/updateAcademicYearModalContent.jsp --%>
<%-- This JSP is intended to be included as partial HTML content via AJAX --%>
<%-- It should NOT contain <html>, <head>, or <body> tags --%>

<%@page import="com.samridhi.bean.staffs.StaffBean"%>
<%@page import="com.samridhi.service.staffs.StaffsDetailsService"%>
<%@page import="java.util.Iterator"%>
<%@page import="java.util.List"%>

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
            StaffsDetailsService staffdetailsService = new StaffsDetailsService();
            // TODO: Implement this method in your StaffCategoryService
            // It should fetch an StaffBean object based on the ID.
            List<StaffBean> ll = staffdetailsService.getStaffsDetailsBasedonStaffid(idValue);
            Iterator<StaffBean> itr1 = ll.listIterator();
			while (itr1.hasNext()) {
				StaffBean cb = (StaffBean) itr1.next();
				%>
				<div class="modal-body" id="actualModalFormContent">
			    <input type="hidden" name="hiddenid" id="hiddenid" value="<%= acadIdParam %>"/>
			    
			    
			   <%--  <input type="hidden" name="ustaffidval" id="ustaffidval"
							value="<%=staffid%>" /> --%>
						<div class="ml-2 col-sm-6 form-group">
							<!--   <div id="msg"></div> -->

							<input type="file" name="img[]" class="imgfile" accept="image/*"
								style="visibility: hidden; position: absolute;">
							<div class="input-group my-3">
								<!--       <input type="text" class="form-control" disabled placeholder="Upload File" id="file"> -->
								<div>
								
								<img src="${pageContext.request.contextPath}/ImageDelivery?file=<%=cb.getStaffphoto() %>"
                     id="<%=cb.getStaffid()%>" alt="Photo Not Available" title="Staff Photo" 
                     width="100px" height="100px"> 
								</div>

							</div>
						</div>
						<div class="form-group">
							<label>Staff Code</label> <input type="text"
								class="form-control" disabled="disabled"
								value="<%=cb.getStaffcode()%> " readonly>
						</div>


						<div class="form-group">
							<label for="uempname">Staff Name</label> <input type="text"
								class="form-control" value="<%=cb.getStaffname()%>"
								id="uempname" name="uempname">
						</div>

						<div class="form-group">
							<label for="udob">DOB</label> <input type="text"
								class="form-control" value="<%=cb.getDateofbirth()%>" id="udob" readonly="readonly"
								name="udob">
						</div>

						<div class="form-group">
							<label for="ugendervalue">Gender</label> <input type="text"
								class="form-control" id="ugendervalue" name="ugendervalue"
								value="<%=cb.getGender()%>">

						</div>

						<div class="form-group">
							<label for="ufathername">Father name</label> <input type="text"
								class="form-control" id="ufathername" name="ufathername"
								maxlength="19" title="Enter Father Name"
								placeholder="Father Name" value="<%=cb.getFathername()%>">
						</div>

						<div class="form-group">
							<label for="umothername">Mother name</label> <input type="text"
								class="form-control" id="umothername" name="umothername"
								maxlength="19" title="Enter Mother Name"
								placeholder="Mother Name" value="<%=cb.getMothername()%>">
						</div>

						<div class="form-group">
							<label for="umarit">Marital Status</label> <input type="text"
								class="form-control" id="umarit" name="umarit" required
								value="<%=cb.getMaritalstatus()%>">
						</div>

						<div class="form-group">
							<label for="uspouse">Spouse Name</label> <input type="text"
								class="form-control" value="<%=cb.getSpousename()%>"
								id="uspouse" name="uspouse">
						</div>

						<div class="form-group">
							<label for="ublood">Blood Group</label> <input type="text"
								class="form-control" id="ublood" name="ublood" required
								value="<%=cb.getBloodgroup()%>">

						</div>

						<div class="form-group">
							<label for="umobno">Mobile No</label> <input type="text"
								class="form-control" id="umobno" name="umobno"
								value="<%=cb.getStaffcontactno()%>">
						</div>

						<div class="form-group">
							<label for="ualmobno">Alternate Mobile no</label> <input
								type="text" class="form-control" id="ualmobno" name="ualmobno"
								value="<%=cb.getStafsecondaryno()%>" required>
						</div>

						<div class="form-group">
							<label for="ucommadd">Communicate Address</label>
							<textarea class="form-control" id="ucommadd" name="ucommadd"
								rows="3" maxlength="199"><%=cb.getCorresaddress()%></textarea>
						</div>

						<!-- <div class="form-group" id="clickme">
		<input type="checkbox" id="check" name="check">
	    <label for="check">Same as Communicate Address</label>
		</div> -->


						<div class="form-group">
							<label for="upermaadd">Permenant Address</label>
							<textarea class="form-control" id="upermaadd" name="upermaadd"
								rows="3" maxlength="199"><%=cb.getPermanentaddress()%></textarea>
						</div>

						<%-- <div class="form-group">
							<label for="uvillage">Village</label> <input type="text"
								class="form-control" required disabled="disabled"
								value="<%=cb.getVillagename()%>">
						</div> --%>

						<div class="form-group">
    <label for="uvillageDisplay">Village</label>
    <div id="villageContainer">
        <!-- Display input field - initially visible -->
        <input type="text"
               class="form-control village-display"
               id="uvillageDisplay"
               name="uvillageDisplay"
               value="<%= cb.getVillagename() %>"
               readonly
               title="Click to change village">

        <!-- Select dropdown - initially hidden and empty except for "Select Any One" -->
        <select class="form-control village-edit"
                id="selectVillageDropdown"
                name="village"
                style="display: none;">
            <option value="">Select Any One</option>
            <!-- Options will be populated dynamically by jQuery via AJAX -->
        </select>

        <!-- Hidden input to hold the actual selected village ID for form submission -->
        <input type="hidden" id="villageIdHidden" name="villid" value="<%= cb.getVillid() %>">
        <!-- Hidden input to store the original village name, useful for reverting changes -->
        <input type="hidden" id="originalVillageName" value="<%= cb.getVillagename() %>">

        <!-- Loading indicator (optional) -->
        <div id="villageLoadingIndicator" style="display: none; margin-top: 5px; color: #666;">Loading villages...</div>
    </div>
</div>
						
						
						<div class="form-group">
							<label for="udoj">DOJ</label> <input type="text"
								class="form-control" value="<%=cb.getDateofjoin()%>" id="udoj" readonly="readonly"
								name="udoj">
						</div>

						<div class="form-group">
							<label for="uaathar">Aadhaar No.</label> <input type="text"
								class="form-control" id="uaathar" name="uaathar" maxlength="12"
								value="<%=cb.getAadhaarno()%>">
						</div>

						<div class="form-group">
							<label for="upan">PAN</label> <input type="text"
								class="form-control" id="upan" name="upan" maxlength="10"
								value="<%=cb.getPan()%>">
						</div>

			
			
			
			</div>
				<script>

				$(document).ready(function () {
				    $('#udob').on('click', function () {
				      const $this = $(this);

				      // Temporarily remove readonly and change to date type
				      $this.prop('readonly', false);
				      $this.attr('type', 'date');

				      // Focus to open the date picker
				      $this.focus();

				      // Listen for change once
				      $this.one('change', function () {
				        const selectedDate = $this.val();

				        // Optional formatting (e.g., human-readable format)
				        const formattedDate = new Date(selectedDate).toISOString().split('T')[0]; // YYYY-MM-DD

				        // Revert to text type and make it readonly again
				        $this.attr('type', 'text');
				        $this.prop('readonly', true);

				        // Update the displayed value
				        $this.val(formattedDate);
				      });
				    });
				  });

</script>

<script>

				$(document).ready(function () {
				    $('#udoj').on('click', function () {
				      const $this = $(this);

				      // Temporarily remove readonly and change to date type
				      $this.prop('readonly', false);
				      $this.attr('type', 'date');

				      // Focus to open the date picker
				      $this.focus();

				      // Listen for change once
				      $this.one('change', function () {
				        const selectedDate = $this.val();

				        // Optional formatting (e.g., human-readable format)
				        const formattedDate = new Date(selectedDate).toISOString().split('T')[0]; // YYYY-MM-DD

				        // Revert to text type and make it readonly again
				        $this.attr('type', 'text');
				        $this.prop('readonly', true);

				        // Update the displayed value
				        $this.val(formattedDate);
				      });
				    });
				  });

</script>
				<%
				
				
			}
			
        }
         catch (Exception e) { // Catch other potential service errors
            System.err.println("Error fetching Staff personal details: " + e.getMessage());
        }
    }

    
%>

