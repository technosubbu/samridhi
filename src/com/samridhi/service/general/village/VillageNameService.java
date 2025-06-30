package com.samridhi.service.general.village;

import java.sql.SQLException;
import java.util.List;







import org.apache.log4j.Logger;


import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.dao.general.villagename.VillageNameDao;
import com.samridhi.exception.DaoException;
import com.samridhi.exception.ServiceException;

public class VillageNameService {
	
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(VillageNameService.class);
	
	VillageNameDao bd;
public VillageNameService(){
	bd=new VillageNameDao();
	
}
/*public VillageNameBean createNewVillageName(VillageNameBean bb)
{
	VillageNameBean bbean=null;
	System.out.println("Department available: "+!isVillnameAvailable(bb.getVillagename()));
	if(!isVillnameAvailable(bb.getVillagename()))
	{
		
		bbean=bd.create(bb);
		System.out.println("service Exit");
	}
return bbean;
}*/

public VillageNameBean createNewVillageName(VillageNameBean bb)throws SQLException
{
	try {
        if (bb == null || bb.getVillagename() == null || bb.getVillagename().isEmpty()) {
            // logger.error("Attempted to create base class with null or empty name.");
            log.error("Error: Village or town name cannot be null or empty."); // Placeholder for logger
            return null; // Indicate failure
        }

        String villagename = bb.getVillagename();

        if (isTownorVillagenameAvailable(villagename)) {
            log.error("Warning: Village or town name '" + villagename + "' already exists."); // Placeholder
            return null; // Indicate failure due to duplicate
        }

        // 3. Delegate to DAO for actual creation
        VillageNameBean createdBean = bd.create(bb);
        log.info("Info: Successfully created base class: " + createdBean.getVillagename()); // Placeholder
        return createdBean;

    }catch (Exception e) { 
        log.error("Critical Error: An unexpected error occurred while creating Village or town name: " + e.getMessage()); // Placeholder
        
        return null; // Indicate general failure
    }
}


/*public boolean isTownorVillagenameAvailable(String villname)
{
	System.out.println("service entry");
	VillageNameBean b = null;
	try {
		b = bd.get(villname);
	} catch (Exception e) {
		e.printStackTrace();
	}
	
	if(b!=null)
	{
		return true;	
	}
	else
	{
		return false;
	}
	}*/

public boolean isTownorVillagenameAvailable(String villagename) {
    // Basic validation for the input name for the check
    if (villagename == null || villagename.isEmpty()) {
        // logger.warn("Attempted to check existence with null or empty base class name.");
        log.error("Warning: Attempted to check existence with null or empty village or town name."); // Placeholder
        return false;
    }

    try {
       
    	VillageNameBean b = bd.get(villagename);
        return b != null; // True if found, false if not
    } catch (Exception e) {
       
        log.error("Error: Failed to check village or town existence for '" + villagename + "': " + e.getMessage()); // Placeholder
       
        return false; // Cannot confirm existence due to error, so treat as not existing for this check
                      // (or you might throw a runtime exception if this is a critical failure)
    }
}
//get all Brand list
public List<VillageNameBean> getVillagenameList()
{
	VillageNameBean sb=new VillageNameBean();
	
	VillageNameDao sd= new VillageNameDao();
	
	return sd.getAllVillageorTownlist(sb);
			
}
public List<VillageNameBean> getActiveVillageList(String acstatus)throws SQLException
{
	VillageNameBean sb=new VillageNameBean();
	sb.setStatus(acstatus);
	VillageNameDao sd= new VillageNameDao();
	
	return sd.getAllVillageorTownlist(sb);
			
}

public List<VillageNameBean> getVillageDetail(String villid)

{
	VillageNameBean sb=new VillageNameBean();
	sb.setVillid(villid);
	System.out.println("the get value of villid "+villid);
	VillageNameDao cd= new VillageNameDao();
	return cd.getAllVillageorTownlist(sb);
			
}


/*public VillageNameBean updateVillageName(VillageNameBean bb) {
	VillageNameBean sbean=new VillageNameBean();
	sbean=bd.updateVillageName(bb);
	return sbean;
}*/

public boolean updateVillageorTown(VillageNameBean bb)throws ServiceException {
	
    boolean updateResult = false;

    try {
        updateResult = bd.updateVillageName(bb);

        if (updateResult) {
            log.info("Service layer: Village or town details for updated successfully.");
        } else {
            log.warn("Service layer: Village or town with id '" + bb.getVillid() + "' not found for update.");
            log.error("Village or town with ID " + bb.getVillid() + " not found for update.");
            // Handle as needed: maybe return false or log as shown
        }

    } catch (DaoException e) {
        log.error("Service layer: DAO error occurred for Village or town " + bb.getVillid(), e);

        Throwable cause = e.getCause();
        if (cause instanceof SQLException) {
            SQLException sqlEx = (SQLException) cause;
            if (sqlEx.getSQLState() != null && sqlEx.getSQLState().startsWith("23")) {
                // Integrity constraint violation (e.g. duplicate entry)
                log.warn("Duplicate entry for Village or town: " + bb.getVillid(), sqlEx);
                log.error("A Village or town member with this unique detail already exists. Please check your input.", sqlEx);
            } else {
                log.error("A SQL error occurred during Village or town update.", sqlEx);
            }
        } else {
            log.error("An internal application error occurred during Village or town update.", e);
        }
    } catch (Exception ex) {
        log.error("Unexpected error in service while updating Village or town for class id: " + bb.getVillid(), ex);
    }

    return updateResult;
}

public boolean deleteVillageName(VillageNameBean bbean)
{
	boolean allDeletionsSuccessful = true; // Assume success initially

    String villid = bbean.getVillid();
    
    // Handle null or empty input string
    if (villid == null || villid.trim().isEmpty()) {
        log.warn("Service: Attempt to delete Academic Year with null or empty ID string. Returning false.");
        return false;
    }

    // Split the comma-separated string into individual IDs
    String[] idsToDelete = villid.split(",");

    // Iterate through each ID and attempt to delete it
    for (String id : idsToDelete) {
        String trimmedId = id.trim(); // Trim whitespace from each ID
        if (trimmedId.isEmpty()) {
            log.warn("Service: Encountered an empty ID in the comma-separated string. Skipping.");
            continue; // Skip empty strings that might result from extra commas
        }
        VillageNameBean currentDeleteBean = new VillageNameBean();
        currentDeleteBean.setVillid(trimmedId); // Set the ID for the current deletion attempt
        // Call the DAO method, which now returns a boolean
        boolean currentDeletionStatus = bd.deleteVillageName(currentDeleteBean);

        if (currentDeletionStatus) {
            log.info("Service: Successfully processed deletion for Village or town ID: " + trimmedId);
        } else {
            log.warn("Service: Failed to delete Village or town with ID: " + trimmedId + ". (DAO returned false)");
            allDeletionsSuccessful = false; // If even one deletion fails, the overall operation is not fully successful
        }
    }

    return allDeletionsSuccessful; // Return overall status
}
public int getActiveVillageCount(String statusname)
{
	VillageNameBean bcb=new VillageNameBean();
	bcb.setStatus(statusname);
	VillageNameDao dd=new VillageNameDao();
return dd.getActiveVillageNameCount(bcb);	
}
}

