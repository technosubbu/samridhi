package com.samridhi.general.common;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;

public class DateUtility {

    public static String formatDateString(String dateString, String inputFormat, String outputFormat) {
        if (dateString == null || dateString.isEmpty()) {
            return null; // Or handle empty/null as needed
        }

        try {
            DateTimeFormatter inputFormatter = DateTimeFormatter.ofPattern(inputFormat);
            LocalDate localDate = LocalDate.parse(dateString, inputFormatter);
            DateTimeFormatter outputFormatter = DateTimeFormatter.ofPattern(outputFormat);
            return localDate.format(outputFormatter);
        } catch (DateTimeParseException e) {
            System.err.println("Error formatting date: " + dateString + " from " + inputFormat + " to " + outputFormat + " - " + e.getMessage());
            return null; // Or throw an exception, log, etc.
        }
    }
}