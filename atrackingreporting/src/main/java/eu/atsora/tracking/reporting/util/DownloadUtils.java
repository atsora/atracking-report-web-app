// Copyright (C) 2026 Atsora Solutions
//
// SPDX-License-Identifier: EPL-2.0

package eu.atsora.tracking.reporting.util;

import java.io.File;
import java.nio.file.InvalidPathException;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;

/**
 * Control of the files that may be sent to a client
 */
public final class DownloadUtils {

  private static final List<String> IMAGE_EXTENSIONS = Arrays.asList("png", "gif", "jpg", "jpeg", "jpe", "bmp", "svg");

  private DownloadUtils() {}

  /**
   * Get the file a client asks for, only if it is located in one of the allowed folders
   * 
   * The path is checked before any access to the file system,
   * so that nothing can be deduced on the other files, and no network path is reached
   * 
   * @param source
   *          path that is received from the client
   * @param allowedFolders
   *          folders whose files may be sent. The null or empty ones are ignored
   * @return the file to send, or null if it is not allowed or if it does not exist
   */
  public static File getAllowedFile(String source, String... allowedFolders) {
    if (source == null || source.isEmpty()) {
      return null;
    }
    try {
      Path path = Paths.get(source).toAbsolutePath().normalize();
      for (String folder : allowedFolders) {
        if (folder == null || folder.trim().isEmpty()) {
          continue;
        }
        if (path.startsWith(Paths.get(folder).toAbsolutePath().normalize())) {
          File file = path.toFile();
          return file.isFile() ? file : null;
        }
      }
    }
    catch (InvalidPathException e) {
      return null;
    }
    return null;
  }

  /**
   * Same as getAllowedFile, for the images only: the folder of the thumbnails may also contain the report designs
   */
  public static File getAllowedImage(String source, String... allowedFolders) {
    File file = getAllowedFile(source, allowedFolders);
    if (file == null) {
      return null;
    }
    String name = file.getName();
    String extension = name.substring(name.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
    return IMAGE_EXTENSIONS.contains(extension) ? file : null;
  }
}
