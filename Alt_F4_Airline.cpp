// ANDRHEY H. TITONG
#include <iostream>
#include <conio.h>
#include <sstream>
#include <vector>

}
vector<string> wrapText(const string& text, int maxWidth) {
    vector<string> lines;
    istringstream words(text);
    string word, line;

    while (words >> word) {
        // If adding the next word exceeds width
        if (line.size() + word.size() + 1 > maxWidth) {
            lines.push_back(line);
            line = word; // start new line
        } else {
            if (!line.empty()) line += " ";
            line += word;
        }
    }

    if (!line.empty()) {
        lines.push_back(line);
    }
    return lines;
}
struct Developer {
    string name;
    string studentNo;
    string section;
    string role;
    string summary;
};
vector<Developer> team = {
    // ANDRHEY H. TITONG
    {
        "ANDRHEY H. TITONG",
        "CA202509717",
        "E003",
        "Project Manager / Programmer / System UI Designer",
        "I developed the user interface and main functionalities of the Flight Ticketing System using C++, focusing on creating a clean and organized console-based application with a menu-driven structure. I designed the layout using custom functions like centerText(), padText(), and formatLine() to properly align text, display banners, and maintain a consistent 146-character width interface. I implemented the login and signup system with password masking using _getch() to improve user privacy, along with input validation to ensure correct entries. I controlled the system flow using loops and switch-case statements, allowing users to navigate smoothly between modules such as Departure, Booking, My Tickets, and About. In the booking module, I handled user input for flight details and passenger information, including validation for flight class selection. I also developed the ticket management module where users can simulate upgrading and rescheduling flights. Additionally, I created multi-page navigation for the departure and About sections, showing how a structured system can display information across different screens. The About section includes system documentation such as features, coding concepts, purpose, and developer details, formatted clearly for readability. Overall, I applied important programming concepts like functions, loops, conditionals, and string formatting to build a structured, user-friendly system that simulates real airline ticketing operations in a console environment."
    },
    // TYPE YOUR NAME HERE
    {
        "YOUR NAME HERE",
        "YOUR STUDENT # HERE",
        "E003",
        "YOUR ROLE",
        "Type Your Summary Here"
    }
};

void showBanner() {
    system("cls");
    cout << R"(
->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->

   _____/\\\\\\\\\_____/\\\________/\\\\\\\\\\\\\\\_____________________/\\\\\\\\\\\\\\\_________/\\\____                                  
    ___/\\\\\\\\\\\\\__\/\\\_______\///////\\\/////_____________________\/\\\///////////________/\\\\\____                                 
     __/\\\/////////\\\_\/\\\_____________\/\\\____________/\\\__________\/\\\_________________/\\\/\\\____                                
      _\/\\\_______\/\\\_\/\\\_____________\/\\\___________\/\\\__________\/\\\\\\\\\\\_______/\\\/\/\\\____                               
       _\/\\\\\\\\\\\\\\\_\/\\\_____________\/\\\________/\\\\\\\\\\\______\/\\\///////______/\\\/__\/\\\____                              
        _\/\\\/////////\\\_\/\\\_____________\/\\\_______\/////\\\///_______\/\\\___________/\\\\\\\\\\\\\\\\_                             
         _\/\\\_______\/\\\_\/\\\_____________\/\\\___________\/\\\__________\/\\\__________\///////////\\\//__                           
          _\/\\\_______\/\\\_\/\\\\\\\\\\\\\\\_\/\\\___________\///___________\/\\\____________________\/\\\____                          
           _\///________\///__\///////////////__\///___________________________\///_____________________\///_____                          
    _______________/\\\\\\\\\_____/\\\\\\\\\\\____/\\\\\\\\\______/\\\______________/\\\\\\\\\\\__/\\\\\_____/\\\__/\\\\\\\\\\\\\\\_           
     _____________/\\\\\\\\\\\\\__\/////\\\///___/\\\///////\\\___\/\\\_____________\/////\\\///__\/\\\\\\___\/\\\_\/\\\///////////__          
      ____________/\\\/////////\\\_____\/\\\_____\/\\\_____\/\\\___\/\\\_________________\/\\\_____\/\\\/\\\__\/\\\_\/\\\_____________         
       ___________\/\\\_______\/\\\_____\/\\\_____\/\\\\\\\\\\\/____\/\\\_________________\/\\\_____\/\\\//\\\_\/\\\_\/\\\\\\\\\\\_____        
        ___________\/\\\\\\\\\\\\\\\_____\/\\\_____\/\\\//////\\\____\/\\\_________________\/\\\_____\/\\\\//\\\\/\\\_\/\\\///////______       
         ___________\/\\\/////////\\\_____\/\\\_____\/\\\____\//\\\___\/\\\_________________\/\\\_____\/\\\_\//\\\/\\\_\/\\\_____________      
          ___________\/\\\_______\/\\\_____\/\\\_____\/\\\_____\//\\\__\/\\\_________________\/\\\_____\/\\\__\//\\\\\\_\/\\\_____________     
           ___________\/\\\_______\/\\\__/\\\\\\\\\\\_\/\\\______\//\\\_\/\\\\\\\\\\\\\\\__/\\\\\\\\\\\_\/\\\___\//\\\\\_\/\\\\\\\\\\\\\\\_    
            ___________\///________\///__\///////////__\///________\///__\///////////////__\///////////__\///_____\/////__\///////////////__

                                                                                          The Fastest Way To Cancel Your Flight!  

->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->
)" << endl;
}
void welcomeText() {
    cout << centerText("Welcome aboard the ALT+F4 Airline Service Portal.", bannerWidth) << "\n\n";
    cout << centerText("Your digital gateway to flight booking, ticket management,", bannerWidth) << "\n";
    cout << centerText("and travel information - all in one streamlined system.", bannerWidth) << "\n\n";
    cout << centerText("Every journey begins with a command.", bannerWidth) << "\n\n";
    cout << centerText("************************************************************************", bannerWidth) << "\n";
    cout << centerText("Press any key to proceed to the main menu...", bannerWidth) << "\n"; _getch();
}
void showSelector() {
    system("cls");
    showBanner();
    cout << R"(
                                                                 __|__
                                                           *---o--(_)--o---*
                                                           
                                                     => TYPE '1' TO SELECT LOG IN    

                                                     => TYPE '2' TO SELECT SIGN UP 

                                                     ->->->->->->->->->->->->->->->
    )" << endl;
}

string getPassword(const string& prompt, int bannerWidth) { // From COPILOT FOR PASSWORD HASH , STILL VALID FOR GETTING THE VALUE BUT W/ HASH.
    cout << string(61,' ') << prompt;
    string password;
    char ch;

    while (true) {
        ch = _getch(); // read one key without echo

        if (ch == 13) { // Enter key
            cout << endl;
            break;
        } else if (ch == 8) { // Backspace
            if (!password.empty()) {
                password.pop_back();
                cout << "\b \b"; // erase last *
            }
        } else {
            password.push_back(ch);
            cout << '*'; // print * instead of actual char
        }
    }
    return password;
}
void loginPage() {
    system("cls");
    showBanner();
    string userName;
    string userPassword;

    cout << centerText("--- LOG IN ---", bannerWidth) << "\n\n";
    cout << string(61,' ') << "Username: "; cin >> userName;
    userPassword  = getPassword("Confirm Password: ", bannerWidth);
    cout << centerText("\nPERMISION GRANTED! ENTER ANY KEY TO CONTINUE...", bannerWidth);

}
void singupOrLoginReminder() {
    int optionWidth = 50;
    string row1 =
        padText("[User]", optionWidth) + 
        padText("[Password]", optionWidth);
    string row2 =
        padText("> 5-15 characters", optionWidth) + 
        padText("> Letters (A-Z)", optionWidth);
    string row3 =
        padText("> Letters (A-Z, a-z)", optionWidth) + 
        padText("> Letters (a-z)", optionWidth);
    string row4 =
        padText("> Numbers (0-9)", optionWidth) + 
        padText("> Numbers (0-9)", optionWidth);
    string row5 =
        padText("> No spaces", optionWidth) + 
        padText("> No spaces", optionWidth);
    string row6 =
        padText("> No special symbols (@, #, $, %)", optionWidth) + 
        padText("> 1 Special Character", optionWidth);

    cout << centerText("----- REMINDER -----\n", bannerWidth) << endl;
    cout << string(15,' ') << centerText(row1, bannerWidth) << endl;
    cout << string(18,' ') << centerText(row2, bannerWidth) << endl;
    cout << string(18,' ') << centerText(row3, bannerWidth) << endl;
    cout << string(18,' ') << centerText(row4, bannerWidth) << endl;
    cout << string(18,' ') << centerText(row5, bannerWidth) << endl;
    cout << string(18,' ') << centerText(row6, bannerWidth) << '\n' << endl;
}
void signupPage() {
    system("cls");

    string userName;
    string userPassword;
    string cUserPassword;
    string passNotMatch = "The password did not match. Press any key to try again...\n\n";

    while (true) {
        system("cls");
        showBanner();
        singupOrLoginReminder();
        
        cout << centerText("--- SIGN UP ---", bannerWidth) << "\n\n";
        cout << string(61,' ') << "Username: "; cin >> userName;

        userPassword   = getPassword("Password: ", bannerWidth);
        cUserPassword  = getPassword("Confirm Password: ", bannerWidth);

        if (userPassword == cUserPassword) {
            system("cls");
            showBanner();
            cout << centerText("Account created successfully!\n\n", bannerWidth) << "\n\n";
            break; 
        } else {
            cout << "\n" << centerText(passNotMatch, bannerWidth) << "\n\n";
            _getch(); 
        }
    }
}

void pageHeader1();
void mainMenu();

// Case 1
void departurePage1();
void departurePage2();
void departurePage3();
// Case 2
void bookAFlight();
// Case 3
void myTickets();
void myTicketsUpgrade();
void myTicketsReSchedule();

// Case 4
void aboutSelector();
void aboutPage1();
void aboutPage2();
void aboutPage3();
void aboutPage4();
void aboutPage5();
// Case 6
bool logOut();

void pageHeader1() {
    system("cls");
    showBanner();
    cout << centerText(string(49,'/') + ' ' + string(49,'\\'), bannerWidth) << endl;
    cout << centerText("[" + string(41,'=') + " ALT + F4 AIRLINE " + string(42,'=') + "]", bannerWidth) << endl;
    cout << centerText(string(49,'\\') + ' ' + string(49,'/'), bannerWidth) << '\n' << endl;
}
void mainMenu(){
    int optionWidth = 40;

    system("cls");
    pageHeader1();

    string line1 =
        padText("[1] DEPARTURE", optionWidth) + 
        padText("[2] BOOK A FLIGHT", optionWidth) + 
        padText("[3] MY TICKETS", optionWidth);
    string line2 =
        padText("[4] ABOUT", optionWidth) + 
        padText("[5] SETTINGS", optionWidth) + 
        padText("[6] LOG OUT", optionWidth);

    cout << centerText(string(67,'=') + " MAIN MENU " + string(68,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << endl;
    cout << centerText(line2, bannerWidth) << endl;
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
}

// Case 1
void departurePageSelector() {
    int selectDeparturePage;
    
    cout << "Select # 1-4: "; cin >> selectDeparturePage;
    
        switch (selectDeparturePage){
            case 1: departurePage1(); break;
            case 2: departurePage2(); break;
            case 3: departurePage3(); break;
            case 4: return;
            default: 
                cout << "1-4 Numbers Only. Please Try Again.\n"; 
                departurePageSelector();
        }
}
void departurePage1() {
    int optionWidth = 36;

    system("cls");
    pageHeader1();
    
    string line1 =
        padText("[1] Page 1 <<<", optionWidth) + 
        padText("[2] Page 2", optionWidth) + 
        padText("[3] Page 3", optionWidth) +
        padText("[4] Back to Menu", optionWidth);

    pageHeader1();
    cout << centerText('\n' + string(67,'=') + " DEPARTURE " + string(68,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << endl;
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    departurePageSelector();
}
void departurePage2() {
    int optionWidth = 36;

    system("cls");
    pageHeader1();

    string line1 =
        padText("[1] Page 1", optionWidth) + 
        padText("[2] Page 2 <<<", optionWidth) + 
        padText("[3] Page 3", optionWidth) +
        padText("[4] Back to Menu", optionWidth);

    pageHeader1();
    cout << centerText('\n' + string(67,'=') + " DEPARTURE " + string(68,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << endl;
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    departurePageSelector();
}
void departurePage3() {
    int optionWidth = 36;

    system("cls");
    pageHeader1();
    
    string line1 =
        padText("[1] Page 1", optionWidth) + 
        padText("[2] Page 2", optionWidth) + 
        padText("[3] Page 3 <<<", optionWidth) +
        padText("[4] Back to Menu", optionWidth);

    pageHeader1();
    cout << centerText('\n' + string(67,'=') + " DEPARTURE " + string(68,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << endl;
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    departurePageSelector();
}

// Case 2
void bookAFlight() {
    int optionWidth = 40;
    int flightClassChoice = 0;
    string flightNumber;
    string flightClass;
    string passengerFirstName;
    string passengerLastName;
    string dateOfBirth;
    string gender;
    string civilStatus;
    string address;
    
    system("cls");
    pageHeader1();

    string line1 =
        padText("[1] First Class", optionWidth) + 
        padText("[2] Business Class", optionWidth) + 
        padText("[3] Economy", optionWidth);
    
    cout << centerText(string(65,'=') + " BOOK A FLIGHT " + string(66,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << "\n";
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    cout << centerText("Flight Number: ", bannerWidth); cin >> flightNumber;

    while (flightClassChoice < 1 || flightClassChoice > 3) {
        cout << centerText("Flight Class (1-3): ", bannerWidth); cin >> flightClassChoice;

        switch (flightClassChoice) {
            case 1: flightClass = "First Class"; break;
            case 2: flightClass = "Business Class"; break;
            case 3: flightClass = "Economy"; break;
            default: 
                cout << "1-3 Numbers Only. Please Try Again.\n";
        }
    }
    
    cout << centerText("Passenger First Name: ", bannerWidth); cin >> passengerFirstName;
    cout << centerText("Passenger Last Name: ", bannerWidth); cin >> passengerLastName;
    cout << centerText("Date of Birth: ", bannerWidth); cin >> dateOfBirth;
    cout << centerText("Gender: ", bannerWidth); cin >> gender;
    cout << centerText("Civil Status: ", bannerWidth); cin >> civilStatus;
    cout << centerText("Address: ", bannerWidth); cin >> address;
    
    cout 
        << "\n === YOU ENTERED ==="
        << centerText("Flight Number: ", bannerWidth) << flightNumber << "\n"
        << centerText("Flight Class: ", bannerWidth) << flightClass << "\n"
        << centerText("Passenger First Name: ", bannerWidth) << passengerFirstName << "\n"
        << centerText("Passenger Last Name: ", bannerWidth) << passengerLastName << "\n"
        << centerText("Date of Birth: ", bannerWidth) << dateOfBirth << "\n"
        << centerText("Gender: ", bannerWidth) << gender << "\n"
        << centerText("Civil Status: ", bannerWidth) << civilStatus << "\n"
        << centerText("Address: ", bannerWidth) << address 
        << endl;
    system("pause");
}

// Case 3
void myTicketsSelector() {
    int selectMyTicketsModification;
    
    cout << "Select # 1-3: "; cin >> selectMyTicketsModification;
    
        switch (selectMyTicketsModification){
            case 1: myTicketsUpgrade(); break;
            case 2: myTicketsReSchedule(); break;
            case 3: return;
            default: 
                cout << "1-3 Numbers Only. Please Try Again.\n"; 
                myTicketsSelector();
        }
}
void myTickets() {
    int optionWidth = 40;

    system("cls");
    pageHeader1();

    string line1 =
        padText("[1] FLIGHT UPGRADE", optionWidth) + 
        padText("[2] RE-SCHEDULE FLIGHT", optionWidth) + 
        padText("[3] GO BACK TO MENU", optionWidth);
    
    pageHeader1();
    cout << centerText('\n' + string(67,'=') + " MY TICKETS " + string(68,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << "\n";
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    // My Tickets in a Table Format Here
    
    myTicketsSelector();
}
void myTicketsUpgrade() {
    int optionWidth = 40;

    system("cls");
    pageHeader1();

    string line1 =
        padText("[1] FLIGHT UPGRADE <<<", optionWidth) + 
        padText("[2] RE-SCHEDULE FLIGHT", optionWidth) + 
        padText("[3] GO BACK TO MENU", optionWidth);
    
    pageHeader1();
    cout << centerText('\n' + string(63,'=') + " MY TICKETS UPGRADE " + string(63,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << "\n";
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    // My Tickets Upgrade Logic Here
    
    myTicketsSelector();
}
void myTicketsReSchedule() {
    int optionWidth = 40;

    system("cls");
    pageHeader1();

    string line1 =
        padText("[1] FLIGHT UPGRADE", optionWidth) + 
        padText("[2] RE-SCHEDULE FLIGHT <<<", optionWidth) + 
        padText("[3] GO BACK TO MENU", optionWidth);
    
    pageHeader1();
    cout << centerText('\n' + string(62,'=') + " MY TICKETS RE-SCHEDULE " + string(60,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << "\n";
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    // My Tickets Re-Schedule Logic Here
    
    myTicketsSelector();
}

// Case 4
void aboutSelector() {
    int selectAboutPage;
    
    cout << "Select # 1-6: "; cin >> selectAboutPage;
    
        switch (selectAboutPage){
            case 1: aboutPage1(); break;
            case 2: aboutPage2(); break;
            case 3: aboutPage3(); break;
            case 4: aboutPage4(); break;
            case 5: aboutPage5(); break;
            case 6: return;
            default: 
                cout << "1-6 Numbers Only. Please Try Again.\n"; 
                aboutSelector();
        }
    
}
void aboutPage1() {
    int optionWidth = 40;

    system("cls");
    
    string line1 =
        padText("[1] ABOUT SYSTEM <<<", optionWidth) + 
        padText("[2] SYSTEM FEATURES", optionWidth) + 
        padText("[3] CODING DETAILS", optionWidth);
    string line2 = 
        padText("[4] PURPOSE", optionWidth) + 
        padText("[5] DEVELOPER", optionWidth) + 
        padText("[6] GO BACK TO MENU", optionWidth);
    
    pageHeader1();
    cout << centerText('\n' + string(69,'=') + " ABOUT " + string(70,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << "\n";
    cout << centerText(line2, bannerWidth) << "\n";
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    // ABOUT SYSTEM DETAILS
    cout
        << centerText(string (50,'-') + " ABOUT SYSTEM " + string (50,'-'), bannerWidth) << "\n\n"
        
        << centerText("ALT + F4 AIRLINE", bannerWidth) << "\n"
        << centerText("FLIGHT TICKETING SYSTEM", bannerWidth) << "\n\n"

        << centerText("This project is a console-based Flight Ticketing System developed using the C++ programming", bannerWidth) << "\n"
        << centerText("language. It is designed to simulate real-world airline booking and ticket management operations", bannerWidth) << "\n"
	    << centerText("within a text-based user interface.", bannerWidth) << "\n\n"

        << centerText("The system provides users with an interactive platform where they can log in securely, create", bannerWidth) << "\n"
    	<< centerText("accounts, book airline tickets, and manage their travel information. It follows a structured,", bannerWidth) << "\n"
    	<< centerText("menu-driven navigation approach, allowing users to easily access different modules such as", bannerWidth) << "\n"
	    << centerText("departure viewing, booking services, and ticket modifications.", bannerWidth) << "\n\n"
	    
        << centerText("This application focuses on delivering a simplified yet functional representation of how airline", bannerWidth) << "\n"
    	<< centerText("systems manage passenger records, flight classes, and customer interactions. Despite being a", bannerWidth) << "\n"
    	<< centerText("console application, the system emphasizes usability, readability, and organized output formatting", bannerWidth) << "\n"
	    << centerText("to enhance user experience.", bannerWidth) << "\n\n"
	    << endl;

    aboutSelector();
}
void aboutPage2() {
    int optionWidth = 40;

    system("cls");
    
    string line1 =
        padText("[1] ABOUT SYSTEM", optionWidth) + 
        padText("[2] SYSTEM FEATURES <<<", optionWidth) + 
        padText("[3] CODING DETAILS", optionWidth);
    string line2 = 
        padText("[4] PURPOSE", optionWidth) + 
        padText("[5] DEVELOPER", optionWidth) + 
        padText("[6] GO BACK TO MENU", optionWidth);
        
    int contentWidth = 80;
    int leftMargin = (bannerWidth - contentWidth) / 2;
    
    pageHeader1();
    cout << centerText('\n' + string(70,'=') + " ABOUT " + string(69,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << "\n";
    cout << centerText(line2, bannerWidth) << "\n";
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    // SYSTEM FEATURES DETAILS
    cout
        << centerText(string (50,'-') + " SYSTEM FEATURES " + string (50,'-'), bannerWidth) << "\n\n"
        
        << formatLine("[1] Departure Viewing System", leftMargin) << "\n"
        << formatLine("    - Enables users to navigate through multiple pages of scheduled departures.", leftMargin) << "\n"
        << formatLine("    - Demonstrates structured navigation using multi-page menu selections.", leftMargin) << "\n"
        << formatLine("    - Simulates how real airline systems display available flights.", leftMargin) << "\n\n"
        
        << formatLine("[2] Flight Booking Module", leftMargin) << "\n"
        << formatLine("    - Allows users to input complete passenger details including:", leftMargin) << "\n"
        << formatLine("        - First Name and Last Name", leftMargin) << "\n"
        << formatLine("        - Date of Birth", leftMargin) << "\n"
        << formatLine("        - Gender and Civil Status", leftMargin) << "\n"
        << formatLine("        - Address information", leftMargin) << "\n"
        << formatLine("        - etc.", leftMargin) << "\n"
        << formatLine("    - Provides selection of flight class (First Class, Business Class, Economy).", leftMargin) << "\n"
        << formatLine("    - Demonstrates structured data input and validation.", leftMargin) << "\n\n"
        
        << formatLine("[3] Ticket Management Module", leftMargin) << "\n"
        << formatLine("    - Allows modification of existing ticket bookings.", leftMargin) << "\n"
        << formatLine("    - Upgrade functionality enables changing to higher flight class.", leftMargin) << "\n"
        << formatLine("    - Re-scheduling functionality allows users to adjust travel plans.", leftMargin) << "\n"
        << formatLine("    - Mimics real airline ticket adjustment systems.", leftMargin) << "\n\n"
        
        << formatLine("[4] User Authentication System", leftMargin) << "\n"
        << formatLine("    - Supports user Login and Signup features.", leftMargin) << "\n"
        << formatLine("    - Password masking implemented to enhance privacy and security.", leftMargin) << "\n"
        << formatLine("    - Includes username and password validation rules.", leftMargin) << "\n"
        << formatLine("    - Provides a basic simulation of account security systems.", leftMargin) << "\n\n"
    	<< endl;
    
    aboutSelector();
}
void aboutPage3() {
    int optionWidth = 40;

    system("cls");
    
    string line1 =
        padText("[1] ABOUT SYSTEM", optionWidth) + 
        padText("[2] SYSTEM FEATURES", optionWidth) + 
        padText("[3] CODING DETAILS <<<", optionWidth);
    string line2 = 
        padText("[4] PURPOSE", optionWidth) + 
        padText("[5] DEVELOPER", optionWidth) + 
        padText("[6] GO BACK TO MENU", optionWidth);
        
    int contentWidth = 80;
    int leftMargin = (bannerWidth - contentWidth) / 2;
    
    pageHeader1();
    cout << centerText('\n' + string(70,'=') + " ABOUT " + string(69,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << "\n";
    cout << centerText(line2, bannerWidth) << "\n";
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    // CODING DETAILS 
    cout
        << centerText(string (50,'-') + " SYSTEM FEATURES " + string (50,'-'), bannerWidth) << "\n\n"
        
        << formatLine("Programming Language : C++", leftMargin) << "\n\n"
        
        << formatLine("This system demonstrates the practical application of core programming concepts:", leftMargin) << "\n\n"
        
        << formatLine("Core Concepts Used:", leftMargin) << "\n"
        << formatLine("    - Functions", leftMargin) << "\n"
        << formatLine("        - Used to divide the program into smaller, reusable components.", leftMargin) << "\n"
        << formatLine("        - Improves readability, maintainability, and modular design.", leftMargin) << "\n\n"
        
        << formatLine("    - Switch-Case Statements", leftMargin) << "\n"
        << formatLine("        - Controls menu navigation and user selection.", leftMargin) << "\n"
        << formatLine("        - Simplifies decision-making processes in the system flow.", leftMargin) << "\n\n"
        
        << formatLine("    - Loops (While, Recursive Calls)", leftMargin) << "\n"
        << formatLine("        - Maintains continuous execution of the program.", leftMargin) << "\n"
        << formatLine("        - Ensures proper input validation and user interaction flow.", leftMargin) << "\n\n"
        
        << formatLine("    - Loops (While, Recursive Calls)", leftMargin) << "\n"
        << formatLine("        - Maintains continuous execution of the program.", leftMargin) << "\n"
        << formatLine("        - Ensures proper input validation and user interaction flow.", leftMargin) << "\n\n"
        
        << formatLine("    - Input/Output Handling", leftMargin) << "\n"
        << formatLine("        - Uses cin for accepting user input.", leftMargin) << "\n"
        << formatLine("        - Uses cout for displaying formatted output.", leftMargin) << "\n\n"
        
        << formatLine("    - Loops (While, Recursive Calls)", leftMargin) << "\n"
        << formatLine("        - Maintains continuous execution of the program.", leftMargin) << "\n"
        << formatLine("        - Ensures proper input validation and user interaction flow.", leftMargin) << "\n\n"
        
        << formatLine("    - String Manipulation", leftMargin) << "\n"
        << formatLine("        - Handles user input data such as names and addresses.", leftMargin) << "\n"
        << formatLine("        - Controls formatting and alignment of text display.", leftMargin) << "\n\n"

        << formatLine("    - Console UI Design", leftMargin) << "\n"
        << formatLine("        - Custom text alignment using centerText() and padText().", leftMargin) << "\n"
        << formatLine("        - Clean and organized layout for better readability.", leftMargin) << "\n"
        << formatLine("        - Uses banners and separators to simulate a graphical interface.", leftMargin) << "\n\n"

        << formatLine("Special Implementations:", leftMargin) << "\n"

        << formatLine("    - Password Masking System", leftMargin) << "\n"
        << formatLine("        - Implemented using _getch() to hide typed characters.", leftMargin) << "\n"
        << formatLine("        - Enhances user privacy during login and signup.", leftMargin) << "\n\n"

        << formatLine("    - Dynamic Text Alignment", leftMargin) << "\n"
        << formatLine("        - Uses custom functions to center and format output.", leftMargin) << "\n"
        << formatLine("        - Ensures consistent display regardless of text length.", leftMargin) << "\n\n"

        << formatLine("    - Multi-Page Navigation", leftMargin) << "\n"
        << formatLine("        - Departure system uses multiple pages for structured navigation.", leftMargin) << "\n"
        << formatLine("        - Demonstrates real-world pagination concepts in console systems.", leftMargin) << "\n\n"

        << formatLine("    - Structured Menu System", leftMargin) << "\n"
        << formatLine("        - Uses layered menus for navigation between system features.", leftMargin) << "\n"
        << formatLine("        - Allows smooth and user-friendly interaction.", leftMargin) << "\n\n"

        << formatLine("    - Error Handling (Basic)", leftMargin) << "\n"
        << formatLine("        - Validates user input for menu selections and choices.", leftMargin) << "\n"
        << formatLine("        - Prevents invalid entries and improves system stability.", leftMargin) << "\n\n"
    	<< endl;
    
    aboutSelector();
}
void aboutPage4() {
    int optionWidth = 40;

    system("cls");
    
    string line1 =
        padText("[1] ABOUT SYSTEM", optionWidth) + 
        padText("[2] SYSTEM FEATURES", optionWidth) + 
        padText("[3] CODING DETAILS", optionWidth);
    string line2 = 
        padText("[4] PURPOSE <<<", optionWidth) + 
        padText("[5] DEVELOPER", optionWidth) + 
        padText("[6] GO BACK TO MENU", optionWidth);
    
    pageHeader1();
    cout << centerText('\n' + string(69,'=') + " ABOUT " + string(70,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << "\n";
    cout << centerText(line2, bannerWidth) << "\n";
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    // PURPOSE DETAILS
    cout
        << centerText(string (50,'-') + " PURPOSE " + string (50,'-'), bannerWidth) << "\n\n"

        << centerText("The purpose of this project is to demonstrate fundamental programming knowledge and system design", bannerWidth) << "\n"
        << centerText("skills in C++. It aims to apply theoretical concepts such as control structures, modular programming,", bannerWidth) << "\n"
	    << centerText("and user input handling into a practical application.", bannerWidth) << "\n\n"

        << centerText("Additionally, the project serves as a simulation of how real-world systems operate in industries like", bannerWidth) << "\n"
    	<< centerText("airlines, booking services, and customer management platforms. It also helps in developing logical", bannerWidth) << "\n"
	    << centerText("thinking, problem-solving abilities, and structured programming techniques.", bannerWidth) << "\n\n"
	    
        << centerText("This system highlights how even a console-based program can be designed to be user-friendly,", bannerWidth) << "\n"
	    << centerText("efficient, and visually organized through proper coding practices.", bannerWidth) << "\n\n"
	    << endl;
	   
   aboutSelector();
}
void aboutPage5() {
    int optionWidth = 40;

    system("cls");
    
    string line1 =
        padText("[1] ABOUT SYSTEM", optionWidth) + 
        padText("[2] SYSTEM FEATURES", optionWidth) + 
        padText("[3] CODING DETAILS", optionWidth);
    string line2 = 
        padText("[4] PURPOSE", optionWidth) + 
        padText("[5] DEVELOPER <<<", optionWidth) + 
        padText("[6] GO BACK TO MENU", optionWidth);
        
    int contentWidth = 100;
    int leftMargin = (bannerWidth - contentWidth) / 2;
    
    pageHeader1();
    cout << centerText('\n' + string(70,'=') + " ABOUT " + string(69,'='), bannerWidth) << endl;
    cout << centerText(line1, bannerWidth) << "\n";
    cout << centerText(line2, bannerWidth) << "\n";
    cout << centerText(string(146,'=') + '\n', bannerWidth) << endl;
    
    cout << centerText(string (50,'-') + " DEVELOPER " + string (50,'-'), bannerWidth) << "\n" << endl;

    for (const auto& dev : team) {
        cout << formatLine("Name      : " + dev.name, leftMargin) << "\n"
             << formatLine("Student # : " + dev.studentNo, leftMargin) << "\n"
             << formatLine("Section   : " + dev.section, leftMargin) << "\n"
             << formatLine("Role      : " + dev.role, leftMargin) << "\n\n";
    
        vector<string> wrappedText = wrapText(dev.summary, contentWidth);
    
        for (const string& line : wrappedText) {
            cout << formatLine(line, leftMargin) << "\n";
        }
    
        cout << "\n";
    }

    aboutSelector();
}

bool logOut() {
    int optionWidth = 40;

    system("cls");
    showBanner();
    
    string logOutSelector;
    
    string title = " ARE YOU SURE YOU WANT TO LOG OUT? ";
    int side = (bannerWidth - title.length()) / 2 - 50;
        
    cout << centerText(string(side, '-') + title + string(side, '-'), bannerWidth) << "\n\n"; 
    cout << centerText("[Y] YES" + string(10, ' ') + "[N] NO", bannerWidth) << "\n\n";
    
    cout << "Type Here: "; cin >> logOutSelector;
    
    if (logOutSelector == "N" || logOutSelector == "n" ||
        logOutSelector == "No" || logOutSelector == "NO" || logOutSelector == "no") {
        return false;
    }
    else if (logOutSelector == "Y" || logOutSelector == "y" ||
             logOutSelector == "Yes" || logOutSelector == "YES" || logOutSelector == "yes") {
        return true;
    }
    // default (invalid input)
    cout << "Invalid input. Try again.\n";
    return logOut();
}
int main() {
    int Selector;
    int selectMainMenu = 0;

    showBanner();
    welcomeText();
    system("cls");

    while (Selector < 1 || Selector > 2) {
        showSelector();

        cout << string(63,' ') << "Select: ";
        cin >> Selector;

        if(Selector == 1) {
            loginPage();
        }
        else if (Selector == 2) {
            signupPage();

        }
        else cout << centerText("Please select 1 or 2 only. Press any key to continue...", bannerWidth) << "\n"; _getch(); // else errorSelector();
    }

    mainMenu();

    while (true) {
        system("cls");
        pageHeader1();
        mainMenu();
        
        cout << "Select # 1-6: "; cin >> selectMainMenu;
        
        switch (selectMainMenu) {
            case 1: departurePage1(); break;
            case 2: bookAFlight(); break;
            case 3: myTickets(); break;
            case 4: aboutPage1(); break;
            case 5: cout << "5. Settings\n"; break;
            case 6:
                if (logOut()) {
                    return 0; // exits program
                }
                break;
            default: cout << "1-6 Numbers Only. Please Try Again.\n";
        }
    }   
return 0;
}