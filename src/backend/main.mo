import Array "mo:core/Array";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type and storage
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Application-specific types and functions
  public type StructuredAnswer = {
    finalAnswer : Text;
    explanation : Text;
    steps : [Text];
    example : Text;
    codeSnippet : ?Text;
    summary : Text;
  };

  public query ({ caller }) func getCategories() : async [Text] {
    // Public access - no authorization check needed
    ["Programming", "Data Structures", "Mathematics", "Electronics", "Mechanical Basics"];
  };

  public query ({ caller }) func getPlatformInfo() : async Text {
    // Public access - no authorization check needed
    "DoubtSolver is a simple platform providing instant structured answers to common engineering questions.";
  };

  public shared ({ caller }) func submitQuestion(question : Text, category : Text) : async StructuredAnswer {
    // Require user role to submit questions
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit questions");
    };

    let lowerCategory = category.toLower();

    switch (lowerCategory) {
      case ("programming") {
        {
          finalAnswer = "The print() function in Python is used to output data to the console.";
          explanation = "The print() function takes one or more objects, converts them to strings if necessary, and displays them on the screen. It's one of the most used functions in Python for debugging and user interaction.";
          steps = ["Type print(', followed by the data to display.", "Close the parentheses.", "Run the program to see the output."];
          example = "print('Hello, world!')";
          codeSnippet = ?"print('Hello, world!')";
          summary = "Use print() to display information in Python programs.";
        };
      };
      case ("data structures") {
        {
          finalAnswer = "A Stack is a Last-In-First-Out (LIFO) data structure.";
          explanation = "Stacks allow adding and removing elements only from the top. The last element added is the first one to be removed. Common operations are push (add to top) and pop (remove from top)";
          steps = ["Push adds element to the top.", "Pop removes element from the top.", "Peek returns top element without removing it."];
          example = "Pushing elements 1, 2, 3 results in [1, 2, 3] where 3 is at the top.";
          codeSnippet = ?("let mut stack: Vec<i32> = Vec::new();\nstack.push(1);\nstack.push(2);\nlet top = stack.pop();");
          summary = "Use stacks for LIFO scenarios and undo functionalities.";
        };
      };
      case ("mathematics") {
        {
          finalAnswer = "The area of a circle is calculated using the formula A = πr^2.";
          explanation = "The area (A) of a circle is found by squaring the radius (r) and multiplying by pi (approximately 3.14159). This formula gives you the space inside the circle.";
          steps = ["Measure the radius of the circle.", "Multiply the radius by itself (r * r).", "Multiply the result by π."];
          example = "If the radius is 3 cm, area = 3.14159 x 3 x 3 = 28.27431 cm²";
          codeSnippet = ?("import math\nradius = 5\narea = math.pi * radius ** 2");
          summary = "Remember: Area of a circle = π x radius squared";
        };
      };
      case ("electronics") {
        {
          finalAnswer = "Ohm's Law states that Voltage (V) = Current (I) x Resistance (R).";
          explanation = "Ohm's Law explains the relationship between voltage, current, and resistance in an electrical circuit. It helps calculate one value if the other two are known.";
          steps = ["Identify voltage, current, or resistance values.", "Use the formula V = I x R.", "Rearrange to find missing value if needed."];
          example = "If R = 10 ohms and I = 2A, then V = 10 x 2 = 20V";
          codeSnippet = ?("voltage = current * resistance");
          summary = "Ohm's Law is fundamental for circuit analysis.";
        };
      };
      case ("mechanical basics") {
        {
          finalAnswer = "Newton's Second Law: Force (F) = Mass (m) x Acceleration (a).";
          explanation = "This law connects the force applied to an object, its mass, and the resulting acceleration. More force means more acceleration, but heavier objects accelerate slower with the same force.";
          steps = ["Measure the mass of the object.", "Determine the acceleration.", "Multiply mass by acceleration to find force."];
          example = "If m = 5kg and a = 2m/s², then F = 5 x 2 = 10N";
          codeSnippet = ?("def calculate_force(mass, acceleration): return mass * acceleration");
          summary = "Remember: F = m x a for force calculations.";
        };
      };
      case (_) {
        {
          finalAnswer = "Sorry, I don't have a specialized answer for that category yet.";
          explanation = "It seems your question falls outside the current available categories. Please try to use one of the existing categories or check your spelling.";
          steps = ["Review available categories using getCategories().", "Submit your question with one of those categories."];
          example = "Available categories: Programming, Data Structures, Mathematics, Electronics, Mechanical Basics";
          codeSnippet = null;
          summary = "Please use a recognized category for best results.";
        };
      };
    };
  };
};
