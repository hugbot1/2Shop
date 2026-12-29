# 2Shop server setup for development
# Downloading needed programs for server
Step 1: Clone the repo with git "git clone https://github.com/hugbot1/2Shop.git"
<br />
Step 2: Download Fiddler Classic at https://www.telerik.com/fiddler/fiddler-classic
<br />
# Setup Fiddler Classic
In Fiddler, open Tools > Options
<br />
In the HTTPS tab turn on HTTPS Connects
<br />
Enable HTTPS decrypting
<br />
Ignore server certificate errors
<br />
In the Connections tab tick Allow remote computers to connect
<br />
Turn off Act as system proxy on startup
<br />
Back in the HTTPS tab click Actions > Export Root Certificate to Desktop
<br />
In the HTTPS tab also add "https://idbe-wup.cdn.nintendo.net" to the "Skip decryption for the following hosts" box
<br />
Press OK
<br />
Now click on the "FiddlerScript" tab
<br />
Replace the contents with "https://github.com/hugbot1/2Shop/blob/main/fiddlerscript.js"
<br />
Click "Save Script"
