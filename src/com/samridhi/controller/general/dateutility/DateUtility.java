package com.samridhi.controller.general.dateutility; // Or whatever your utility package is

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;

public class DateUtility {

    /**
     * Attempts to parse a date string from one of multiple possible input formats
     * and then format it into a single desired output format.
     *
     * @param dateString The date string to be parsed.
     * @param inputFormats An array of possible input date formats to try.
     * @param outputFormat The desired output date format.
     * @return The formatted date string, or null if parsing fails for all input formats.
     */
    public static String formatDateString(String dateString, String[] inputFormats, String outputFormat) {
        if (dateString == null || dateString.trim().isEmpty()) {
            return null; // Or return an empty string, depending on your requirement
        }

        Date parsedDate = null;

        // Try parsing the date string with each provided input format
        for (String format : inputFormats) {
            try {
                SimpleDateFormat parser = new SimpleDateFormat(format);
                // Set lenient to false for strict parsing
                parser.setLenient(false);
                parsedDate = parser.parse(dateString);
                // If parsing is successful, break the loop
                break;
            } catch (ParseException e) {
                // Keep trying with the next format
                // You can add logging here for debugging if a format fails
                // System.err.println("Failed to parse date '" + dateString + "' with format '" + format + "': " + e.getMessage());
            }
        }

        if (parsedDate != null) {
            // If successfully parsed, format it to the desired output format
            SimpleDateFormat formatter = new SimpleDateFormat(outputFormat);
            return formatter.format(parsedDate);
        } else {
            // If no format could parse the date string
            System.err.println("DateUtility: Could not parse date string '" + dateString + "' with any provided input formats.");
            return null; // Or throw an IllegalArgumentException
        }
    }

    /**
     * Convenience method for a single known input format.
     * @param dateString The date string to be parsed.
     * @param inputFormat The input date format.
     * @param outputFormat The desired output date format.
     * @return The formatted date string, or null if parsing fails.
     */
    public static String formatDateString(String dateString, String inputFormat, String outputFormat) {
        return formatDateString(dateString, new String[]{inputFormat}, outputFormat);
    }
}