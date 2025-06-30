package com.samridhi.controller.staffs.personaldetails;

import java.io.File;
import java.io.IOException;



import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.Part;

import org.apache.log4j.Logger;


import com.samridhi.bean.staffs.StaffBean;
import com.samridhi.service.staffs.StaffsDetailsService;

@WebServlet("/AddStaffBasicDetails")
@MultipartConfig()
public class AddStaffBasicDetails extends HttpServlet {
	final static Logger log = Logger.getLogger(AddStaffBasicDetails.class);
	private static final long serialVersionUID = 1L;
       
	private static final String UPLOAD_DIR = "D:/SAMRIDHI/StaffPhotos";
    private static final String JSP_PATH = "/WEB-INF/portal/staffbasicdetails.jsp"; // Adjust to your actual JSP


    public AddStaffBasicDetails() {
        super();
        
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)  {
        try {
			response.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED, "GET method is not supported for this URL.");
		} catch (IOException e) {
			// TODO Auto-generated catch block
			log.warn("GET request attempted on AddStaffBasicDetails servlet, which only supports POST.");
		}
        
    }

	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
	
		 StaffsDetailsService sds = new StaffsDetailsService();
	        StaffBean staffBean = new StaffBean();
	        RequestDispatcher dispatcher = request.getRequestDispatcher(JSP_PATH);


		//String uploaddir = pathfind;
		//String originalfilename = null;
		//Part filePart;
	/*	
		try {
			filePart = request.getPart("file");
			
			
			
			
		} catch (IOException e) {
			log.info(e);
			log.error(e.getMessage());
		} catch (ServletException e) {
			log.info(e);
			log.error(e.getMessage());
		}*/
		
		/*String staffcatid=request.getParameter("staffcate");
		String staffcode=request.getParameter("staffcode");
		String staffname=request.getParameter("staffname");
		String staffdob=request.getParameter("edate");
		System.out.println(staffdob);
		String gender=request.getParameter("gender");
		String fathername=request.getParameter("fathername");
		String mothername=request.getParameter("mothername");
		String maritsta=request.getParameter("maritsta");
		String spousename=request.getParameter("spousename");
		String blood=request.getParameter("blood");
		String staffmobile=request.getParameter("empmob");
		String staffaltermobile=request.getParameter("empmoba");
		String commadd=request.getParameter("commadd");
		String permaadd=request.getParameter("permaadd");
		String villid=request.getParameter("village");
		String dateofjoin=request.getParameter("dateofjoin");
		String aatharno=request.getParameter("aatharno");
		String pan=request.getParameter("pan");
		String status=request.getParameter("status");*/
		
	        String staffcatid = request.getParameter("staffcate");
	        String staffcode = request.getParameter("staffcode");
	        String staffname = request.getParameter("staffname");
	        String staffdob = request.getParameter("edate"); // Staff Date of Birth
	        String gender = request.getParameter("gender");
	        String fathername = request.getParameter("fathername");
	        String mothername = request.getParameter("mothername");
	        String maritsta = request.getParameter("maritsta"); // Marital Status
	        String spousename = request.getParameter("spousename");
	        String blood = request.getParameter("blood"); // Blood Group
	        String staffmobile = request.getParameter("empmob"); // Employee Mobile
	        String staffaltermobile = request.getParameter("empmoba"); // Employee Mobile Alternate
	        String commadd = request.getParameter("commadd"); // Communication Address
	        String permaadd = request.getParameter("permaadd"); // Permanent Address
	        String villid = request.getParameter("village"); // Village ID
	        String dateofjoin = request.getParameter("dateofjoin");
	        String aatharno = request.getParameter("aatharno"); // Aadhar Number
	        String pan = request.getParameter("pan");
	        String status = request.getParameter("status"); 
		
	        try {
	            // Server-side validation for critical fields
	            if (staffcatid == null || staffcatid.trim().isEmpty()) {
	                request.getSession().setAttribute("errorMessage", "Staff Category is required.");
	                dispatcher.forward(request, response); return;
	            }
	            if (staffcode == null || staffcode.trim().isEmpty()) {
	                request.getSession().setAttribute("errorMessage", "Staff Code is required.");
	                dispatcher.forward(request, response); return;
	            }
	            if (staffname == null || staffname.trim().isEmpty()) {
	                request.getSession().setAttribute("errorMessage", "Staff Name is required.");
	                dispatcher.forward(request, response); return;
	            }
	            if (staffdob == null || staffdob.trim().isEmpty()) {
	                request.getSession().setAttribute("errorMessage", "Date of Birth is required.");
	                dispatcher.forward(request, response); return;
	            }

	        
	        
		 /*fd.setStaffcatid(staffcatid);
		 fd.setStaffcode(staffcode);
		 fd.setStaffname(staffname);
		 fd.setDateofbirth(staffdob);
		 fd.setGender(gender);
		 fd.setFathername(fathername);
		 fd.setMothername(mothername);
		 fd.setMaritalstatus(maritsta);
		 fd.setSpousename(spousename);
		 fd.setBloodgroup(blood);
		 fd.setStaffcontactno(staffmobile);
		 fd.setStafsecondaryno(staffaltermobile);
		 fd.setCorresaddress(commadd);
		 fd.setPermanentaddress(permaadd);
		 fd.setVillid(villid);
		 fd.setDateofjoin(dateofjoin);
		 fd.setAadhaarno(aatharno);
		 fd.setPan(pan);
		 fd.setStatus(status);*/
		 
		/* StaffBean bbean = null;
		 
		 String newfilepath=uploaddir;
		 
		  File fileSaveDir = new File(newfilepath);
	        if (!fileSaveDir.exists()) {
	            fileSaveDir.mkdirs();
	        }
	      try {
				for (Part part : request.getParts()) {
					String newfilename=getFileName(part);
					
							String filenameonly=null;
							String finalfilename=null;
						int filenamewoexte=	getFileName(part).lastIndexOf(".");
						if (filenamewoexte > 0) {
							filenameonly = newfilename.substring(0, filenamewoexte)+staffcode;
							String fileextension=newfilename.substring(filenamewoexte+1);
							
							
							finalfilename=staffcode+"."+fileextension;
							}
					File save = new File(newfilepath,finalfilename);
					 				    
				    final String absolutePath = save.getAbsolutePath();
				    System.out.println(absolutePath+" absolute path");
				    fd.setFilename(finalfilename);
					fd.setFilepath(absolutePath);	    
				    part.write(absolutePath);
				    
				  fd.setFilename(finalfilename);
				  fd.setFilepath(absolutePath);
				  fd.setStaffphoto(finalfilename);//previous data is absolutepath
				}
	        }
				catch (ServletException e) {
					
					log.info(e);
					log.error(e.getMessage());
				
	        
				
					}
		 
		try {
			bbean = sds.createNewStaffs(fd);
			
		} catch (Exception e) {
			
			e.getMessage();
		
		}*/
	            String finalFileName = null; // To store the new filename for the photo
	            String absoluteFilePath = null; // To store the absolute path

	            try {
	                Part filePart = request.getPart("file"); // "file" is the name of the input type="file" element
	                String submittedFileName = filePart.getSubmittedFileName();

	                if (submittedFileName != null && !submittedFileName.trim().isEmpty()) {
	                    String fileExtension = "";
	                    int dotIndex = submittedFileName.lastIndexOf('.');
	                    if (dotIndex > 0) {
	                        fileExtension = submittedFileName.substring(dotIndex + 1);
	                    }
	                    // Rename the file to staffcode.extension
	                    finalFileName = staffcode.trim() + (fileExtension.isEmpty() ? "" : "." + fileExtension);
	                    File uploadDirFile = new File(UPLOAD_DIR);

	                    // Create the upload directory if it doesn't exist
	                    if (!uploadDirFile.exists()) {
	                        uploadDirFile.mkdirs();
	                        log.info("Created upload directory: " + UPLOAD_DIR);
	                    }

	                    // Construct the absolute path where the file will be saved
	                    File saveFile = new File(uploadDirFile, finalFileName);
	                    absoluteFilePath = saveFile.getAbsolutePath();

	                    // Write the file to the disk
	                    filePart.write(absoluteFilePath);
	                    log.info("Uploaded staff photo saved to: " + absoluteFilePath);

	                    // Set file details in the StaffBean
	                    staffBean.setFilename(finalFileName); // Stores just the filename
	                    staffBean.setFilepath(absoluteFilePath); // Stores the absolute path
	                    staffBean.setStaffphoto(finalFileName); // Assuming staffphoto field also stores the filename
	                } else {
	                    log.warn("No staff photo uploaded for staff code: " + staffcode);
	                    // Decide whether photo is mandatory or optional. If mandatory, add error message here.
	                }

	            } catch (ServletException e) {
	                log.error("ServletException during file upload (likely related to @MultipartConfig issues or request format): " + e.getMessage(), e);
	                request.getSession().setAttribute("errorMessage", "Failed to upload file due to server configuration. Please contact support.");
	                dispatcher.forward(request, response); return;
	            } catch (IOException e) {
	                log.error("IOException during file upload: " + e.getMessage(), e);
	                request.getSession().setAttribute("errorMessage", "Failed to upload file. Please try again.");
	                dispatcher.forward(request, response); return;
	            }

		/*if(bbean!=null)
		{
		response.sendRedirect("staffbasicdetails.jsp?message="+staffname);
		}
		else
		{
		response.sendRedirect("staffbasicdetails.jsp?error="+staffname);
		}
	}

				private String getFileName(Part part) {
					
					for (String cd : part.getHeader("content-disposition").split(";")) {
			            if (cd.trim().startsWith("filename")) {
			                String filename = cd.substring(cd.indexOf('=') + 1).trim()
			                        .replace("\"", "");
			               
			                return filename.substring(filename.lastIndexOf('/') + 1)
			                        .substring(filename.lastIndexOf('\\') + 1); // MSIE fix.
			               
			            }
			        }
			           return "";
				}*/
	         // --- 3. Populate StaffBean with all details ---
	            staffBean.setStaffcatid(staffcatid.trim());
	            staffBean.setStaffcode(staffcode.trim());
	            staffBean.setStaffname(staffname.trim());
	            staffBean.setDateofbirth(staffdob.trim());
	            staffBean.setGender(gender != null ? gender.trim() : "");
	            staffBean.setFathername(fathername != null ? fathername.trim() : "");
	            staffBean.setMothername(mothername != null ? mothername.trim() : "");
	            staffBean.setMaritalstatus(maritsta != null ? maritsta.trim() : "");
	            staffBean.setSpousename(spousename != null ? spousename.trim() : "");
	            staffBean.setBloodgroup(blood != null ? blood.trim() : "");
	            staffBean.setStaffcontactno(staffmobile != null ? staffmobile.trim() : "");
	            staffBean.setStafsecondaryno(staffaltermobile != null ? staffaltermobile.trim() : "");
	            staffBean.setCorresaddress(commadd != null ? commadd.trim() : "");
	            staffBean.setPermanentaddress(permaadd != null ? permaadd.trim() : "");
	            staffBean.setVillid(villid != null ? villid.trim() : "");
	            staffBean.setDateofjoin(dateofjoin != null ? dateofjoin.trim() : "");
	            staffBean.setAadhaarno(aatharno != null ? aatharno.trim() : "");
	            staffBean.setPan(pan != null ? pan.trim() : "");
	            staffBean.setStatus(status != null ? status.trim() : ""); // Ensure status is set

	            // --- 4. Call Service to Create Staff Record ---
	            StaffBean createdStaffBean = sds.createNewStaffs(staffBean);

	            // --- 5. Process Service Response ---
	            if (createdStaffBean != null && createdStaffBean.getStaffid() != null) { // Assuming getStaffid() returns the generated ID
	                log.info("Successfully added Staff: " + staffname + " with ID: " + createdStaffBean.getStaffid());
	                request.getSession().setAttribute("successMessage", staffname + " (Code: " + staffcode + ") details added successfully!");
	                // The dispatcher.forward() call can still throw ServletException or IOException.
	                // These will be caught by the outer catch (Exception e) block if they occur after this try-catch.
	                dispatcher.forward(request, response);
	            } else {
	                log.error("Failed to create Staff; service returned null or unpopulated bean for staff code: " + staffcode + ". Possible duplicate or internal service error.");
	                request.getSession().setAttribute("errorMessage", "Failed to add staff details for " + staffname + ". It might be a duplicate, or an internal error occurred. Please try again.");
	                dispatcher.forward(request, response);
	            }

	        } catch (Exception e) {
	            // Catch any other unexpected exceptions during the process, including those from dispatcher.forward()
	            log.error("An unexpected error occurred while adding staff details for '" + staffname + "': " + e.getMessage(), e);
	            request.getSession().setAttribute("errorMessage", "An unexpected error occurred. Please contact support.");
	            try {
	                // Attempt to forward again, but handle potential IOException/ServletException from this forward too
	                dispatcher.forward(request, response);
	            } catch (ServletException | IOException forwardEx) {
	                log.error("Error during forwarding after initial exception: " + forwardEx.getMessage(), forwardEx);
	                // At this point, little more can be done, response might already be committed.
	                // Consider sending an error response if forwarding isn't possible.
	                // response.sendError(HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "An internal error occurred.");
	            }
	        }
	    }

	    /**
	     * Utility method to extract filename from content-disposition header.
	     * Note: For modern Servlet API (3.1+), Part.getSubmittedFileName() is generally preferred.
	     * This method provides compatibility for older containers or specific header parsing needs.
	     */
	    private String getFileName(Part part) {
	        for (String content : part.getHeader("content-disposition").split(";")) {
	            if (content.trim().startsWith("filename")) {
	                String filename = content.substring(content.indexOf('=') + 1).trim().replace("\"", "");
	                // Handles paths from different OS (e.g., C:\foo\bar.txt vs /foo/bar.txt)
	                return filename.substring(filename.lastIndexOf('/') + 1)
	                               .substring(filename.lastIndexOf('\\') + 1);
	            }
	        }
	        return "";
	    }
     
	}
