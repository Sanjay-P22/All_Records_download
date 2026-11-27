# Document Hub (Java backend + separate frontend)

A guide site that takes people to the official Aadhaar, PAN, Voter ID and
Ration Card portals. English and Kannada. It stores no personal data.

```
document-hub/
  backend/    Java Spring Boot API   -> http://localhost:8080/api/data
  frontend/   index.html, style.css, app.js
```

## What you need
- JDK 17 or newer
- Maven (or use the VS Code "Extension Pack for Java", which can run Maven projects)
- VS Code extensions: "Extension Pack for Java", "Spring Boot Extension Pack", "Live Server"

## Run the backend
1. Open the `document-hub` folder in VS Code.
2. Open a terminal, then:
   ```
   cd backend
   mvn spring-boot:run
   ```
   (Or open `DocumentHubApplication.java` and click "Run" above `main`.)
3. Check it works: open http://localhost:8080/api/data in a browser. You should see JSON.

## Run the frontend
1. Right-click `frontend/index.html` in VS Code and choose **Open with Live Server**.
2. The page opens at http://127.0.0.1:5500 and loads its content from the backend.

## Change content
Edit `backend/src/main/resources/hub-data.json` (texts, steps, links, states),
then restart the backend.

## Before launching
- Test every official link. Government websites change their addresses.
- Ask a native Kannada reader to check the Kannada text.
- Before hosting online, change `@CrossOrigin(origins = "*")` in
  `DataController.java` to your real website address, and change `API_URL`
  in `frontend/app.js` to your backend address.
