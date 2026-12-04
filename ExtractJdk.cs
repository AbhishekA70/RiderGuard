using System;
using System.IO;
using System.IO.Compression;

class ExtractJdk
{
    static int Main(string[] args)
    {
        var tmp = Environment.GetEnvironmentVariable("TEMP");
        if (string.IsNullOrEmpty(tmp))
            tmp = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Temp");

        var jdkZip = Path.Combine(tmp, "jdk17.zip");
        var outDir = @"C:\jdk17-tmp";

        if (!File.Exists(jdkZip))
        {
            Console.WriteLine("MISSING: " + jdkZip);
            return 1;
        }

        // Clean output dir
        if (Directory.Exists(outDir))
            Directory.Delete(outDir, true);
        Directory.CreateDirectory(outDir);

        Console.WriteLine("Extracting " + jdkZip + " ...");
        try
        {
            ZipFile.ExtractToDirectory(jdkZip, outDir);
            Console.WriteLine("SUCCESS: extracted to " + outDir);
            var entries = Directory.GetFileSystemEntries(outDir);
            foreach (var e in entries)
                Console.WriteLine("  " + Path.GetFileName(e));
            return 0;
        }
        catch (Exception ex)
        {
            Console.WriteLine("FAIL: " + ex.Message);
            return 1;
        }
    }
}
