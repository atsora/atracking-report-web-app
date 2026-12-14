// Copyright (C) 2026 Atsora Solutions
//
// SPDX-License-Identifier: EPL-2.0

package eu.atsora.tracking.reporting.util;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;

import java.io.File;

import org.junit.Before;
import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;

public class DownloadUtilsTest {

  @Rule
  public TemporaryFolder root = new TemporaryFolder();

  private String reports;
  private File page;
  private File secret;

  @Before
  public void setUp() throws Exception {
    reports = root.newFolder("reports").getAbsolutePath();
    page = root.newFile("reports/page.html");
    root.newFile("reports/image.PNG");
    root.newFolder("reports2");
    root.newFile("reports2/page.html");
    secret = root.newFile("context.xml");
  }

  @Test
  public void acceptsFileInAllowedFolder() {
    assertEquals(page, DownloadUtils.getAllowedFile(page.getPath(), null, "", reports));
    assertNotNull(DownloadUtils.getAllowedFile(reports.replace('\\', '/') + "/page.html", reports));
  }

  @Test
  public void refusesFileOutsideAllowedFolder() {
    assertNull(DownloadUtils.getAllowedFile(secret.getPath(), reports));
    assertNull(DownloadUtils.getAllowedFile(reports + "/../context.xml", reports));
    assertNull(DownloadUtils.getAllowedFile(root.getRoot() + "/reports2/page.html", reports));
    assertNull(DownloadUtils.getAllowedFile(secret.getPath(), null, ""));
  }

  @Test
  public void refusesInvalidOrMissingPath() {
    assertNull(DownloadUtils.getAllowedFile(null, reports));
    assertNull(DownloadUtils.getAllowedFile("", reports));
    assertNull(DownloadUtils.getAllowedFile(reports, reports));
    assertNull(DownloadUtils.getAllowedFile(reports + "/missing.html", reports));
    assertNull(DownloadUtils.getAllowedFile(reports + "/page.html\0.png", reports));
  }

  @Test
  public void acceptsOnlyImages() {
    assertNotNull(DownloadUtils.getAllowedImage(reports + "/image.PNG", reports));
    assertNull(DownloadUtils.getAllowedImage(page.getPath(), reports));
  }
}
