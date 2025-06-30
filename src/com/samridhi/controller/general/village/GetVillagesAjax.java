package com.samridhi.controller.general.village; // Adjust package as needed

import java.io.IOException;
import java.sql.SQLException;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.google.gson.Gson; // You will need the Gson library (add to your project's pom.xml or lib folder)
import com.samridhi.bean.general.village.VillageNameBean;
import com.samridhi.service.general.village.VillageNameService;

// Import your Logger if you have one, e.g., org.apache.log4j.Logger
import org.apache.log4j.Logger;

@WebServlet("/GetVillagesAjax")
public class GetVillagesAjax extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private static final Logger log = Logger.getLogger(GetVillagesAjax.class); // Uncomment if using Log4j

    public GetVillagesAjax() {
        super();
    }

    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        VillageNameService villageService = new VillageNameService();
        Gson gson = new Gson(); // Initialize Gson

        try {
        	String status="active";
            List<VillageNameBean> villages = villageService.getActiveVillageList(status);
            String jsonOutput = gson.toJson(villages); // Convert list to JSON
            response.getWriter().write(jsonOutput);
             log.info("Successfully returned " + villages.size() + " villages as JSON."); // Uncomment if using Log4j

        } catch (SQLException e) {
             log.error("SQL Error fetching villages for AJAX: " + e.getMessage(), e); // Uncomment if using Log4j
            System.err.println("SQL Error fetching villages for AJAX: " + e.getMessage());
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR); // Set 500 status
            response.getWriter().write(gson.toJson(new ErrorResponse("Database error: " + e.getMessage())));
        } catch (Exception e) {
             log.error("Unexpected error fetching villages for AJAX: " + e.getMessage(), e); // Uncomment if using Log4j
            System.err.println("Unexpected error fetching villages for AJAX: " + e.getMessage());
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR); // Set 500 status
            response.getWriter().write(gson.toJson(new ErrorResponse("An unexpected error occurred: " + e.getMessage())));
        }
    }

    // Simple helper class for error responses
    private static class ErrorResponse {
        String message;
        public ErrorResponse(String message) {
            this.message = message;
        }
    }
}