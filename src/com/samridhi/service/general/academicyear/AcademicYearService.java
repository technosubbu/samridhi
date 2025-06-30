package com.samridhi.service.general.academicyear;

import java.sql.SQLException;
import java.util.List;







import org.apache.log4j.Logger;

import com.samridhi.bean.general.academicyear.AcademicyearBean;
import com.samridhi.bean.general.baseclasses.BaseClassBean;
import com.samridhi.dao.connection.DbCon;
import com.samridhi.dao.general.academicyear.AcademicYearDao;
import com.samridhi.dao.general.baseclassdao.BaseClassDao;
import com.samridhi.exception.DaoException;
import com.samridhi.exception.ServiceException;

public class AcademicYearService {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(AcademicYearService.class);
AcademicYearDao bd;
public AcademicYearService(){
	bd=new AcademicYearDao();
}

public AcademicyearBean createNewAcademicYear(AcademicyearBean bb)throws SQLException
{
	try {
        if (bb == null || bb.getAcademicyear() == null || bb.getAcademicyear().isEmpty()) {
            // logger.error("Attempted to create base class with null or empty name.");
            log.error("Error: Academic year cannot be null or empty."); // Placeholder for logger
            return null; // Indicate failure
        }

        String acdemicyear = bb.getAcademicyear();

        if (isAcademicYearAvailable(acdemicyear)) {
            log.error("Warning: Base class '" + acdemicyear + "' already exists."); // Placeholder
            return null; // Indicate failure due to duplicate
        }

        // 3. Delegate to DAO for actual creation
        AcademicyearBean createdBean = bd.create(bb);
        log.info("Info: Successfully created base class: " + createdBean.getAcademicyear()); // Placeholder
        return createdBean;

    }catch (Exception e) { 
        log.error("Critical Error: An unexpected error occurred while creating base class: " + e.getMessage()); // Placeholder
        
        return null; // Indicate general failure
    }
}


public boolean isAcademicYearAvailable(String academicyear) {
    // Basic validation for the input name for the check
    if (academicyear == null || academicyear.isEmpty()) {
        // logger.warn("Attempted to check existence with null or empty base class name.");
        log.error("Warning: Attempted to check existence with null or empty base class name."); // Placeholder
        return false;
    }

    try {
       
    	AcademicyearBean b = bd.get(academicyear);
        return b != null; // True if found, false if not
    } catch (Exception e) {
       
        log.error("Error: Failed to check base class existence for '" + academicyear + "': " + e.getMessage()); // Placeholder
       
        return false; // Cannot confirm existence due to error, so treat as not existing for this check
                      // (or you might throw a runtime exception if this is a critical failure)
    }
}

//get all Brand list
public List<AcademicyearBean> getAcademicYearList()
{
	AcademicyearBean sb=new AcademicyearBean();
	return bd.getAllAcademicYearlist(sb);
			
}
public List<AcademicyearBean> getStatusBasedAcademicYearList(String acstatus)
{
	AcademicyearBean sb=new AcademicyearBean();
	sb.setStatus(acstatus);
	
	return bd.getAllAcademicYearlist(sb);
			
}

public List<AcademicyearBean> getAcademicYearDetail(String acadid)

{
	AcademicyearBean sb=new AcademicyearBean();
	sb.setAcadid(acadid);
	/*System.out.println(depid+" this is service layer");*/
	AcademicYearDao cd= new AcademicYearDao();
	return cd.getAllAcademicYearlist(sb);
			
}

/*public List<AcademicyearBean> getEmpCodeIncre(String depid)

{
	AcademicyearBean sb=new AcademicyearBean();
	sb.setAcadid(depid);
	AcademicYearDao cd= new AcademicYearDao();
	return cd.getEmpCodeIncre(sb);
	}*/

/*
public List<BrandBean> getBrandName(String sid)

{
	BrandBean sb=new BrandBean();
	sb.setSid(sid);
	System.out.println(sid);
	BrandDao cd= new BrandDao();
	return cd.getBrandNames(sb);
			
}*/


public boolean updateAcademicYear(AcademicyearBean bb)throws ServiceException {
	AcademicYearDao sd=new AcademicYearDao();
	
	//
    boolean updateResult = false;

    try {
        updateResult = sd.updateAcademicYear(bb);

        if (updateResult) {
            log.info("Service layer: Academic Year details for updated successfully.");
        } else {
            log.warn("Service layer: Academic Year with id '" + bb.getAcadid() + "' not found for update.");
            log.error("Academic Year with ID " + bb.getAcadid() + " not found for update.");
            // Handle as needed: maybe return false or log as shown
        }

    } catch (DaoException e) {
        log.error("Service layer: DAO error occurred for Academic Year " + bb.getAcadid(), e);

        Throwable cause = e.getCause();
        if (cause instanceof SQLException) {
            SQLException sqlEx = (SQLException) cause;
            if (sqlEx.getSQLState() != null && sqlEx.getSQLState().startsWith("23")) {
                // Integrity constraint violation (e.g. duplicate entry)
                log.warn("Duplicate entry for Academic Year: " + bb.getAcadid(), sqlEx);
                log.error("A Academic Year member with this unique detail already exists. Please check your input.", sqlEx);
            } else {
                log.error("A SQL error occurred during Academic Year update.", sqlEx);
            }
        } else {
            log.error("An internal application error occurred during Academic Year update.", e);
        }
    } catch (Exception ex) {
        log.error("Unexpected error in service while updating Academic Year for class id: " + bb.getAcadid(), ex);
    }

    return updateResult;
}

//Delete Department Details
public boolean deleteAcademicYear(AcademicyearBean bbean)
{
	boolean allDeletionsSuccessful = true; // Assume success initially

    String acadid = bbean.getAcadid();
    
    // Handle null or empty input string
    if (acadid == null || acadid.trim().isEmpty()) {
        log.warn("Service: Attempt to delete Academic Year with null or empty ID string. Returning false.");
        return false;
    }

    // Split the comma-separated string into individual IDs
    String[] idsToDelete = acadid.split(",");

    // Iterate through each ID and attempt to delete it
    for (String id : idsToDelete) {
        String trimmedId = id.trim(); // Trim whitespace from each ID
        if (trimmedId.isEmpty()) {
            log.warn("Service: Encountered an empty ID in the comma-separated string. Skipping.");
            continue; // Skip empty strings that might result from extra commas
        }
        AcademicyearBean currentDeleteBean = new AcademicyearBean();
        currentDeleteBean.setAcadid(trimmedId); // Set the ID for the current deletion attempt
        // Call the DAO method, which now returns a boolean
        boolean currentDeletionStatus = bd.deleteAcademicYear(currentDeleteBean);

        if (currentDeletionStatus) {
            log.info("Service: Successfully processed deletion for Academic Year ID: " + trimmedId);
        } else {
            log.warn("Service: Failed to delete Academic Year with ID: " + trimmedId + ". (DAO returned false)");
            allDeletionsSuccessful = false; // If even one deletion fails, the overall operation is not fully successful
        }
    }

    return allDeletionsSuccessful; // Return overall status
}

public int getActiveDepartmentCount(String statusname)
{
	AcademicyearBean bcb=new AcademicyearBean();
	bcb.setStatus(statusname);
	AcademicYearDao dd=new AcademicYearDao();
return dd.getActiveDepartmentCount(bcb);	
}
}

