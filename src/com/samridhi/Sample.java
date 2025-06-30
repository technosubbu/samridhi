 public List<BaseClassBean> getUnassignedBaseClasses(BaseClassBean sb) { // Renamed method
        List<BaseClassBean> unassignedClasses = new ArrayList<>();
        Connection cn = null;
        PreparedStatement psAcademicYear = null;
        ResultSet rsAcademicYear = null;
        PreparedStatement psUnassignedClasses = null;
        ResultSet rsUnassignedClasses = null;

        String activeStatus = "active";

        try {
            // Get a single connection for all operations
            cn = dbCon.getconnection(); // Assuming this gets a connection from a pool or new one

            // Query to get active academic years
            // This can often be optimized by performing a JOIN or more complex NOT EXISTS subquery
            // if you need to fetch specific academic year details for each unassigned class.
            // However, based on your original logic, you seem to want classes NOT IN *any* active academic year.
            // The original logic was flawed in how it iterated academic years and then queried.
            // Let's refine the SQL to get classes NOT IN 'classacademic' based on status.

            // Option 1: Find classes NOT IN classacademic for ANY active academic year
            // This query gets all base classes whose claid is NOT present in classacademic table
            // where the associated acadid has an 'active' status.
            String sql = "SELECT claid, baseclassname FROM baseclasses " +
                         "WHERE claid NOT IN (" +
                         "    SELECT ca.claid FROM classacademic ca " +
                         "    JOIN academicyear ay ON ca.acadid = ay.acadid " +
                         "    WHERE ca.status = ? AND ay.status = ?" + // Assuming both need to be active
                         ")";

            psUnassignedClasses = cn.prepareStatement(sql);
            psUnassignedClasses.setString(1, activeStatus); // For classacademic status
            psUnassignedClasses.setString(2, activeStatus); // For academicyear status

            rsUnassignedClasses = psUnassignedClasses.executeQuery();

            while (rsUnassignedClasses.next()) {
                BaseClassBean currentClass = new BaseClassBean();
                currentClass.setSetclaid(rsUnassignedClasses.getString("claid"));
                currentClass.setBaseclassname(rsUnassignedClasses.getString("baseclassname"));
                // If you need the academic year details, you'd need a different query or logic.
                // Based on your original code, the 'acadid' and 'academicyear' from rs1 were just set on the input sb,
                // not used to filter the *second* query or added to the result list, which was odd.
                unassignedClasses.add(currentClass);
            }

        } catch (SQLException e) {
            // Log the exception properly using a logging framework
            System.err.println("SQL Error in getUnassignedBaseClasses: " + e.getMessage());
            e.printStackTrace(); // For debugging, but use logging in production

            // No rollback needed for SELECT statements
            // If you were doing DML, you'd have something like:
            // try { if (cn != null) cn.rollback(); } catch (SQLException rbEx) { /* log rollback error */ }

            // Re-throw a custom runtime exception or return an empty list
            throw new RuntimeException("Error retrieving unassigned base classes.", e);

        } finally {
            // Close resources in reverse order of creation and check for null
            try {
                if (rsUnassignedClasses != null) rsUnassignedClasses.close();
            } catch (SQLException e) { /* Log error */ System.err.println("Error closing rsUnassignedClasses: " + e.getMessage()); }
            try {
                if (psUnassignedClasses != null) psUnassignedClasses.close();
            } catch (SQLException e) { /* Log error */ System.err.println("Error closing psUnassignedClasses: " + e.getMessage()); }
            try {
                if (rsAcademicYear != null) rsAcademicYear.close(); // If you used this for a different approach
            } catch (SQLException e) { /* Log error */ System.err.println("Error closing rsAcademicYear: " + e.getMessage()); }
            try {
                if (psAcademicYear != null) psAcademicYear.close(); // If you used this for a different approach
            } catch (SQLException e) { /* Log error */ System.err.println("Error closing psAcademicYear: " + e.getMessage()); }
            try {
                if (cn != null) dbCon.closeConnection(cn); // Use the DbCon's close method
            } catch (SQLException e) { /* Log error */ System.err.println("Error closing connection: " + e.getMessage()); }
        }
        return unassignedClasses;
    }

    // --- OR ---

    // Option 2: If you actually need classes not in a *specific* academic year passed in sb.getAcadid()
    // This would be closer to your original intent, but your original code iterated ALL academic years.
    // If the input BaseClassBean (sb) is meant to specify an academic year, you'd do this:

    /*
    public List<BaseClassBean> getClassesNotInSpecificAcademicYear(BaseClassBean sb) {
        List<BaseClassBean> unassignedClasses = new ArrayList<>();
        Connection cn = null;
        PreparedStatement ps = null;
        ResultSet rs = null;

        String activeStatus = "active";

        try {
            cn = dbCon.getconnection(); // Assuming this gets a connection

            // This query gets base classes whose claid is NOT present in classacademic
            // for the specific acadid provided by the input sb object, AND where status is active.
            String sql = "SELECT claid, baseclassname FROM baseclasses " +
                         "WHERE claid NOT IN (" +
                         "    SELECT claid FROM classacademic WHERE status = ? AND acadid = ?" +
                         ")";

            ps = cn.prepareStatement(sql);
            ps.setString(1, activeStatus);
            ps.setString(2, sb.getAcadid()); // Use acadid from the input bean

            rs = ps.executeQuery();

            while (rs.next()) {
                BaseClassBean currentClass = new BaseClassBean();
                currentClass.setSetclaid(rs.getString("claid"));
                currentClass.setBaseclassname(rs.getString("baseclassname"));
                // Add other properties if needed, e.g., currentClass.setAcadid(sb.getAcadid());
                unassignedClasses.add(currentClass);
            }

        } catch (SQLException e) {
            System.err.println("SQL Error in getClassesNotInSpecificAcademicYear: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Error retrieving classes not assigned to specific academic year.", e);
        } finally {
            try { if (rs != null) rs.close(); } catch (SQLException e) { System.err.println("Error closing rs: " + e.getMessage()); }
            try { if (ps != null) ps.close(); } catch (SQLException e) { System.err.println("Error closing ps: " + e.getMessage()); }
            try { if (cn != null) dbCon.closeConnection(cn); } catch (SQLException e) { System.err.println("Error closing connection: " + e.getMessage()); }
        }
        return unassignedClasses;
    }
    */
}