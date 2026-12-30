# 2Shop Server Setup for Development


## Downloading

1. Clone the repo with git:

   ```bash
   git clone https://github.com/hugbot1/2Shop.git
   ```

2. Download [Fiddler Classic](https://www.telerik.com/fiddler/fiddler-classic).


## Setup Fiddler Classic

1. In Fiddler, open **Tools > Options**
2. In the HTTPS tab turn on HTTPS Connects
3. Enable HTTPS decrypting
4. Ignore server certificate errors
5. In the Connections tab tick Allow remote computers to connect
6. Turn off Act as system proxy on startup
7. Back in the HTTPS tab click Actions > Export Root Certificate to Desktop
8. In the HTTPS tab also add `"https://idbe-wup.cdn.nintendo.net"` to the "Skip decryption for the following hosts" box
9. Press OK
10. Now click on the "FiddlerScript" tab
12. Replace the contents with the contents of this file, NOT THE LINK:

    ```text
    https://github.com/hugbot1/2Shop/blob/main/fiddlerscript.js
    ```

13. Click "Save Script"


## Config Windows hosts file

1. Run Notepad as administrator
2. Click file, then open
3. In file name put:

   ```text
   C:\Windows\System32\drivers\etc\hosts
   ```

4. Click "Open"
5. Add the following at the bottom of your hosts file:

   ```text
   # eshop hosts start

   LOCAL_PC_IP_HERE ninja.wup.shop.test.cc
   LOCAL_PC_IP_HERE eshop.test.cc
   LOCAL_PC_IP_HERE ecs.wup.shop.test.cc
   LOCAL_PC_IP_HERE ias.wup.shop.test.cc
   LOCAL_PC_IP_HERE ccs.wup.shop.test.cc
   LOCAL_PC_IP_HERE ccs.cdn.wup.shop.test.cc

   # eshop hosts end
   ```

   After that click file, then save (if your ip ever changes, this needs too also)

## Starting servers

> [!NOTE]
> **YO! THIS IS IMPORTANT:** In each app (Grove, Ninja-Larp, SOAP), before running the setup commands go to each respective `/src` folder and duplicate `example.config.json` and rename it to `config.json`

1. Navigate to the cloned 2Shop repo
2. Navigate to the "nginx" folder
3. Then run `nginx.exe` (must be in command prompt)

### Grove

4. Open a new cmd window and navigate to `2Shop/apps/Grove`
5. Run `npm install`
6. Run `npm run build`
7. Run `npm run start`

### Ninja-Larp

8. Open a new cmd window and navigate to `2Shop/apps/Ninja-Larp`
9. Run `npm install`
10. Run `npm run start`

### SOAP

11. Open a new cmd window and navigate to `2Shop/apps/SOAP`
12. Run `npm install`
13. run `npm start`


## Proceed to <a href="https://github.com/hugbot1/2Shop/blob/main/SETUP2.md">Connecting the Wii U console<a/>
