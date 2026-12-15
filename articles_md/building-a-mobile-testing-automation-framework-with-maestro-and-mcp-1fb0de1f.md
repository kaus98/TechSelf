---
title: "Building a Mobile Testing Automation Framework with Maestro and MCP"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/articles/building-mobile-test-automation-maestro/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Shoumik Chakravarty"
published: "2026-12-15"
fetched_at: "2026-12-15T11:04:25+00:00"
tags: ["building mobile test automation maestro", "Development", "Architecture & Design", "Android Studio", "iOS", "Test Automation", "Android", "Operating Systems", "Unit Testing", "Testing"]
---

# Building a Mobile Testing Automation Framework with Maestro and MCP

_Original: https://www.infoq.com/articles/building-mobile-test-automation-maestro/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [Articles](https://www.infoq.com/articles) Building a Mobile Testing Automation Framework with Maestro and MCP

[Mobile](https://www.infoq.com/mobile/)

[QCon AI Engineering Certification (online, Jan 21): Move important AI decisions forward.](https://certification.qconferences.com/ai-engineering?utm_source=infoq&utm_medium=referral&utm_campaign=topblackribbon_qcertification-ai27 )

Dec 15, 2026 21 min read

by

- [Shoumik Chakravarty](https://www.infoq.com/profile/Shoumik-Chakravarty/)

reviewed by

- [Sergio De Simone](https://www.infoq.com/profile/Sergio-De-Simone/)

#### Follow us on

### Key Takeaways

- Seeing a control on the screen doesn't tell you whether the user can actually use it, so a test that only checks visibility can still go green even when the control is not in the expected state.
- Generating flows from predefined rules through an MCP server keeps each test tied to what the screen should do.
- Espresso is the only tool that truly gives you access to an Android app’s internals. Anything that happens below the UI, such as push handling, lifecycle behavior, or fake backend responses, needs a native test, not an external flow that pokes the screen from the outside.
- XCUITest isn't the iOS version of Espresso. It drives the app from the outside, just like Maestro does, so anything that needs access to iOS internals has to run inside the app's own process, not in another UI test.
- A green result only means something if the flow checks the right thing. A good practice is to reject generated flows with no assertion and run each flow once against a deliberately broken build.

Consider a common pattern in mobile apps: What a screen shows depends on who is signed in, what role and permissions they have for the screen, and the state of its controls. As soon as you have multiple roles, multiple screens, and controls that behave differently depending on who is signed in, the number of combinations starts to multiply significantly.

Take a simple example. A toggle that turns a shared thermostat on or off in a mobile app. Different users see it in completely different states:

- Someone with full permission sees it visible and enabled.
- A read-only user sees it visible but disabled.
- A user with no permission doesn't see it at all.

Now consider a scenario where the toggle was working on the Landing screen and is introduced on the Dashboard screen under the same rules as above, with each platform implementing it separately. Suppose that on Android the read-only user loses the toggle entirely, while on iOS the toggle shows up for everyone, ignoring permissions.

Next consider that a tester sees the Landing screen, where the toggle is working fine and assumes the Dashboard screen is fine too. Failing this check, nothing else catches the bug. Backend tests pass. Unit tests pass, because they're all running with mocks and never see the UI. Manual regression testing can't realistically cover every role × screen × control combination as the app grows. So none of the usual safety nets turn red. This simple scenario shows clearly that we need a more systematic approach to prevent such disasters from happening.

This article walks you through a hybrid approach I have been exploring for this kind of problem and what I learned from building a small sample app to try it out. It uses Maestro flows to check what users actually see, generating those flows from rules through an MCP server. However, it keeps native tests for anything that happens below the UI, and adds a few guardrails so a green test result actually means something.

## One Flow, Both Platforms: The Case for Maestro

Maestro runs mobile UI flows written in YAML. Each flow is just a list of steps, like launching the app, tapping something, typing, or checking what is on the screen. Conveniently, Maestro can run the same flow on both Android and iOS, which makes it a good fit for screens that change based on user roles.

One thing I like about this setup is that you only need one rule for one flow. Many teams already keep a spreadsheet of manual test cases. A row like "read-only user, Dashboard screen, toggle visible and disabled" can turn directly into a flow that signs in as that user, opens the Dashboard, and checks exactly that. Later in the article, I show how to generate these flows automatically.

Another benefit of Maestro is that the same flow runs on both platforms. In the earlier scenario, the toggle broke in different ways on Android and iOS because each platform implemented it separately. A single Maestro flow checks the same states on both platforms and fails on each.

Here is what this test looks like in code. First, the Android-only version in Espresso:

```nolanguage

@RunWith(AndroidJUnit4::class)
class ThermostatToggleReadOnlyTest {

    @Test
    fun readOnlyUserSeesDisabledToggleOnDashboard() {
        val intent = Intent(ApplicationProvider.getApplicationContext(), MainActivity::class.java)
            .putExtra("testRole", "read-only")

        ActivityScenario.launch<MainActivity>(intent).use {
            onView(withId(R.id.nav_dashboard)).perform(click())
            onView(withId(R.id.thermostat_toggle))
                .check(matches(isDisplayed()))
                .check(matches(not(isEnabled())))
        }
    }
}
```

Here is the same check as a Maestro flow that runs on both Android and iOS:

```nolanguage

appId: com.example.app
name: Dashboard / read-only / Thermostat toggle
---
- launchApp:
    clearState: true
    arguments:
      testRole: read-only
- runFlow: navigate/dashboard.yaml
- assertVisible:
    id: thermostat_toggle
    enabled: false
```

In the sample app, both versions passed when the app was correct and failed when I broke it. The flow passes `testRole` as a launch argument and the app reads it at startup to sign in.

Another advantage offered by Maestro is that more people can write these flows. A Maestro flow reads a lot like the spreadsheet row it came from, so QA and the product manager can review it, not just engineers. When a new control arrives, its rules can already be written down.

Maestro can also check a screen by how it looks. The `assertScreenshot` command compares the current screen, or a cropped part of it, with a saved reference image. This approach works well for simple screens or for content the view hierarchy doesn't describe well, like WebViews, maps, media, or custom-drawn views. Keep in mind that it can only carry through checks. It can't find or tap an element by matching an image. The flow still uses selectors, like the id in the examples above, to navigate to the right screen, and assertScreenshot then confirms the screen looks the way it should.

## Why Visibility Checks Aren’t Enough

It's easy to write a test that finds a control on the screen and says it's visible. [Espresso](https://developer.android.com/training/testing/espresso), [XCUITest](https://developer.apple.com/library/archive/documentation/DeveloperTools/Conceptual/testing_with_xcode/chapters/09-ui_testing.html), and [Maestro](https://docs.maestro.dev/get-started/what-is-maestro) can all do that. At first glance it feels like a reasonable check, but in practice, it misses the real problem.

A visibility check only answers one question. It tells you the control is on the screen, but it doesn't tell you whether the user can actually use it. A full-permission user and a read-only user both see the toggle, but only one of them should be able to toggle it. If your test only checks visibility, it finds the right toggle, so it goes green even when the read-only user gets an enabled switch.

Test plans often fall into the same trap. They assume a user either can use the toggle or can't see it at all. It's common to write tests for full permission and no permission and forget the read-only case, which is the one state where visible and usable come apart.

To show this problem clearly, I built a small sample app and then introduced a bug on purpose, so that a read-only user sees an enabled switch. I first ran a visibility-only Maestro flow, which only checks that the toggle is on the screen. It passed, which was not the expected outcome. I then added one line to the same flow so that it also checks the toggle is disabled (`enabled: false`). I will refer to this as the corrected flow. Both versions are shown below. The corrected flow failed, which is exactly what it should do. Once I fixed the bug in the app, it passed.

The code examples in this article come from a small sample app I built to test the approach. The full sample, with the app, tests, flows and tools, is on [GitHub](https://github.com/shoumikchakravarty-dev/maestro-mcp-role-testing).

```nolanguage

# Before: passes for full AND read-only users. It cannot tell them apart.
- assertVisible:
    id: thermostat_toggle

# After: passes only if the toggle is on screen AND disabled.
- assertVisible:
    id: thermostat_toggle
    enabled: false
```

The fix to the initial flow is to assert each state explicitly, for every role, on every screen the control appears on.

## Where Native Tests Still Belong

Using Maestro doesn't mean you stop writing native tests. The separation line between Maestro and native tests is clear. If you want to check something the user can actually see on the screen, Maestro is a good fit. If you need to check something that happens inside the app, you still need Espresso on Android or whatever native option you use on iOS, such as XCTest.

Going back to the shared toggle, when a full-permission user switches the toggle on, two things happen. The app has to send that change to the other shared users of the thermostat, usually through a silent push notification. Then each user's screen has to update and show the right state. Maestro can check the screen, but it can't reach into the app to trigger or inspect the silent push handling. That part belongs in native tests.

Espresso runs inside the Android app's process, so it can call the app's own code, fake backend responses, and check internal state that never reaches the UI. It can also tell the difference between a control that was never added and one that was added and then hidden. Here is a simple example:

```nolanguage

@Test
fun noPermissionUserHasNoToggleOnDashboard() {
    val intent = Intent(ApplicationProvider.getApplicationContext(), MainActivity::class.java)
        .putExtra("testRole", "none")

    ActivityScenario.launch<MainActivity>(intent).use {
        onView(withId(R.id.nav_dashboard)).perform(click())

        // Passes only if the toggle was never added to the screen.
        onView(withId(R.id.thermostat_toggle)).check(doesNotExist())

        // If the app hides it instead, use this:
        // onView(withId(R.id.thermostat_toggle)).check(matches(withEffectiveVisibility(Visibility.GONE)))
    }
}
```

In the sample app, the `doesNotExist` check failed when the toggle was hidden instead of removed, and the GONE check passed. Those two checks look similar, but they mean different things, and Espresso can tell them apart.

Maestro, Espresso and XCUITest each have their place. Maestro is great for checking what users see. Espresso is great for anything inside the Android app. XCUITest can handle iOS system prompts and permissions, but it still runs outside the app, so it can't see internal state. The trick is to use each tool for what it's good at and avoid duplicating tests across platforms when you don't need to.

Here is how they compare side by side:

| **Scenario** | **Maestro** | **Espresso (Android)** | **XCUITest (iOS)** |
|---|---|---|---|
| Same user journey on both platforms | Yes, one flow | No, Android only | No, iOS only |
| Checking a control is visible and enabled/disabled | Yes | Yes | Yes |
| System prompts and permissions | Yes, set at launch | Not on its own; needs UI Automator | Yes |
| Faking backend responses or injecting dependencies | No | Yes, runs inside the app | Only through launch arguments the app reads |
| Asserting internal app state | No | Yes | No, runs outside the app |
| Push, background and lifecycle events | Limited | Yes | Partly: can background and reopen the app, but not see inside it |
| Performance measurement | No | No; Android uses Jetpack Macrobenchmark | Yes, with XCTest metrics |
| Generated from spreadsheet rules, readable by QA and product | Yes | No | No |

## Why iOS Isn’t the Same Story

Android and iOS don't give you the same testing tools, which changes how you check role-based screens. On Android, Espresso runs inside the app, so it can call your own code, fake backend responses, and look at internal state. XCUITest doesn't allow that. [It runs outside the app](https://developer.apple.com/library/archive/documentation/DeveloperTools/Conceptual/testing_with_xcode/chapters/09-ui_testing.html), so it can only see what the user sees on the screen.

Because of that design, some checks you can do natively on Android simply aren't possible with XCUITest. You can't ask the app whether a control was added or hidden. You can't trigger a silent push or inspect how the app handles it. You can only check the final UI.

This situation is where Maestro helps. A Maestro flow runs the same steps on both platforms and checks the same states. If a read-only user should see a disabled toggle, the flow checks that on Android and iOS. It keeps the rule in one place instead of splitting it across two test suites.

In the sample app on Android, the flow failed when the read-only user got an enabled toggle. The same flow is designed to run there unchanged.

Native tests still matter on each platform, but on iOS you need fewer than on Android. On Android, Espresso runs inside the app, so it can check things Maestro cannot, like how the app handles the silent push when another user turns the thermostat on. Those tests stay native. XCUITest on iOS runs outside the app, just like Maestro, so most of what it can check is already covered by the Maestro flows.

## Generating the Flows with MCP

Rules like the ones I described above usually live in a spreadsheet, the one manual testers already work from. Rather than translate rows into flows by hand, an AI agent can generate them through [MCP](https://www.infoq.com/model-context-protocol/), the protocol layer I used in the sample to generate Maestro flows. When a requirement is added or updated, the matching row is added or updated with it, so the rule stays together with the requirement.

Each row describes one check: the screen, the user's role, the element and how to find it, the action to take, any input, and what should happen. A row for the toggle says, in effect: Dashboard screen, read-only user, the thermostat toggle, no action, visible and disabled.

| **Screen** | **Role** | **Element** | **Selector** | **Action** | **Input** | **Validation** | **Expected** |
|---|---|---|---|---|---|---|---|
| Dashboard | read-only | Thermostat toggle | thermostat_toggle |  |  | State check | visible, disabled |

For the row above, this generation produces exactly the Maestro flow shown in the first section, One Flow, Both Platforms.

```nolanguage

ASSERTIONS = {
    "visible, enabled": lambda sel: {"assertVisible": {"id": sel, "enabled": True}},
    "visible, disabled": lambda sel: {"assertVisible": {"id": sel, "enabled": False}},
    "not visible": lambda sel: {"assertNotVisible": {"id": sel}},
}

def generate_flow(row: dict) -> str:
    expected = (row.get("Expected") or "").strip().lower()
    if expected not in ASSERTIONS:
        raise RowRejected(f"{row['Screen']} / {row['Role']} / {row['Element']}: no usable Expected result")

    config = {"appId": APP_ID, "name": f"{row['Screen']} / {row['Role']} / {row['Element']}"}
    steps = [
        {"launchApp": {"clearState": True, "arguments": {"testRole": row["Role"]}}},
        {"runFlow": f"navigate/{row['Screen'].lower()}.yaml"},
        ASSERTIONS[expected](row["Selector"]),
    ]
    return yaml.safe_dump(config, sort_keys=False) + "---\n" + yaml.safe_dump(steps, sort_keys=False)
```

```nolanguage

# Exposed as an MCP tool (MCP Python SDK 2.x)
from mcp.server.mcpserver import MCPServer

server = MCPServer("maestro-flows")

@server.tool()
def generate_maestro_flow(screen: str, role: str, element: str, selector: str, expected: str) -> str:
    """Generate a Maestro flow for one rule row.
    expected must be one of: "visible, enabled", "visible, disabled", "not visible".
    Fails if it is missing or not one of these."""
    return generate_flow({"Screen": screen, "Role": role, "Element": element,
                          "Selector": selector, "Expected": expected})
```

I would keep one clear boundary: The agent generates the flow and Maestro runs it. It can be tempting to let an agent look at the screen, tweak selectors, and regenerate a flow until it passes. If a flow is rewritten by the agent just to make it pass, it isn't really checking the rule anymore. When a flow fails, a person should look at why.

Two things follow. First, the spreadsheet stops being documentation that goes stale and becomes the source of the tests. When a rule changes, the row changes, and the flow is regenerated from it. Second, the Expected column carries real weight. It becomes the assertion in the generated flow and the flow generator refuses a row that doesn't have one. More on that in the next section, Green Is Not Proof.

### Why an Agent and Not Just a Script

The core of the approach is still the flow generator. Its job is simple. Take a row from the spreadsheet and turn it into a Maestro flow. That part should stay predictable. Given the same input, it should always produce the same output.

For a clean spreadsheet with defined rules, a script on its own can do that job perfectly well. If every row is complete, every selector is present, and every expected result follows the same format, a script is all you need.

Real scenarios are not always that well-defined. Someone writes "greyed out" instead of "visible, disabled". A selector is left empty. A permission rule is described in the issue management system where the product requirements are kept, such as Jira, but never makes it into the spreadsheet. A product owner updates the requirement in the issue management system, but the spreadsheet is not updated to match, or the new set of rules is written in a way the flow generator doesn't expect. Faced with situations like these, a script has two choices: Reject them or generate the wrong flow.

An agent can help bridge that gap. The flow generator tells the agent which expected results are allowed, so it can read "greyed out" and map it to "visible, disabled". It can find a missing selector by looking in the app's source code or existing flows, or by inspecting the screen. When a rule is unclear or incomplete, it asks the rule owner instead of assuming, for example by adding a comment on that row in the spreadsheet.

Any change it suggests goes back into the spreadsheet for a person to approve. The agent's job is to make the rule clear. The flow generator still writes the flow.

This situation is where MCP helps. It gives agents a standard way to work with tools. Once the flow generator is exposed through MCP, any agent can use it, whether it's running in an IDE, a chat client, or continuous integration (CI). The important part is that the rules stay in the generator. A row with no expected result does not become a flow and every generated flow still has to pass the checks in the next section.

In a fuller setup, the agent can gather context from several MCP servers at once. It might read the rule from a spreadsheet or issue management system, pull design details from Figma, and inspect the current screen through Maestro's MCP server. Figma, for example, can show which control a rule refers to and how a disabled state is supposed to look. A traditional script would need a separate integration for each of those sources. With MCP, the agent can work across them through a common interface. Whatever context it gathers, the flow still comes from the flow generator, which applies the same rules every time.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/articles/building-mobile-test-automation-maestro/en/resources/269figure-1-1796906499050.jpg)

**Figure 1. The agent gathers context from four sources, but only the flow generator, a custom MCP server, writes the Maestro flow. (Source: created by author with AI assistance.)**

The spreadsheet is still the source of truth. MCP just makes it easier for people and tools to use it.

### How This Approach Differs from Maestro's MCP Server

Maestro already comes with its own MCP server. You start it with maestro mcp and it gives an agent direct access to a mobile device, such as an Android phone, an Android emulator or an iOS simulator. The agent can inspect the screen, take screenshots, run flows, and look up Maestro commands. It is built for exploring an app and figuring out what is happening on the device.

The flow generator, which is a custom MCP server, does not replace Maestro's MCP server. Maestro's server helps an agent understand and work with the app. The flow generator takes an agreed rule and turns it into a test.

|  | **Maestro's MCP server** | **Flow generator (Custom MCP Server)** |
|---|---|---|
| Goal | Explore, write, run, and debug flows | Turn a rule into a flow |
| Works from | The live screen | The spreadsheet row |
| Assertion comes from | The agent | The Expected column |
| If nobody says what to check | The agent decides | No flow is generated |

This difference matters for the approach described in this article.

Imagine an app mistakenly shows an enabled toggle to a read-only user. An agent looking only at the screen could see that toggle, write a flow that checks for an enabled toggle, and the test would pass. The app is wrong, but the test matches what the agent saw.

The flow generator works differently. It gets the expected state from the rule. If the spreadsheet says the toggle should be disabled, the generated flow checks for a disabled toggle, no matter what the screen currently shows.

In practice, the two work well together. An agent can use Maestro's MCP server to inspect the screen and find the right selector, use the flow generator to create the flow, and then run that flow with Maestro.

## Green Is Not Proof

Generating flows solves one problem and creates another. When a person writes a flow, someone has already thought about what it checks. When an agent generates flows from a spreadsheet, nobody reviews them closely. A flow that only taps through a screen and never asserts anything will pass every time as long as nothing crashes and it looks exactly like a flow that is doing real work. That happens more easily than it sounds. A rule might describe an action but leave the Expected column empty. An AI agent writing the YAML might navigate correctly but leave out the final check. Additionally, someone might comment out a failing assertion to get a build green and never put it back.

Green should mean the flow earned it. The sample uses two checks to make sure of that.

The first check happens at generation. Every row needs an expected result and that result becomes the assertion at the end of the flow. For example, "visible, disabled" becomes an assertVisible with enabled: false. A row without an expected result is not turned into a flow. Whoever writes the rule has to say what should be true, or there is no test.

The second check runs before a generated flow is accepted into the suite. A short script reads each flow and rejects any that has no assertion step:

```nolanguage

ASSERTIONS = {"assertVisible", "assertNotVisible", "assertTrue"}

def check(path):
    with open(path) as f:
        docs = [d for d in yaml.safe_load_all(f) if d is not None]
    if not docs:
        return f"{path}: empty flow"
    names = [k for step in docs[-1] or [] for k in (step if isinstance(step, dict) else [step])]
    if not ASSERTIONS & set(names):
        return f"{path}: no assertion step ({', '.join(names)})"
```

Example output:

```nolanguage

REJECTED flows/empty.yaml: empty flow
REJECTED flows/navigates_only.yaml: no assertion step (launchApp, runFlow, tapOn)
REJECTED flows/single_doc_bare.yaml: no assertion step (launchApp)
4 accepted, 3 rejected
```

In a team setting, this script runs in CI before any flow reaches a device. The build stops when a flow is rejected, so nothing runs until the rule owner gives it something to check.

These checks have a limit. They prove that a flow asserts something, not that it asserts the right thing. For example, the script would accept the "Before" flow from the section, Why Visibility Checks Aren’t Enough.

It has an assertion, but it never checks that the toggle is disabled. This failure to check is why the Expected column matters so much. The quality of a test is set where the rule is written, by the person who knows what the screen should do.

Two more steps help close the gap. One is to run each flow once against a wrong role or a broken build. If it still passes, it is not testing anything. That is how the sample was verified and it is what exposed the visibility-only check. The other is a quick human read of what each new flow asserts before it joins the suite.

## Putting It Together

Maestro should cover all the UI cases. The MCP server generates the flows from the spreadsheet rules and the validity checks make sure each one asserts something. Native tests on Android and iOS cover only what happens below the UI. The majority of the testing is still covered by Maestro.

| **If the flow…** | **It goes in** |
|---|---|
| checks what a user can see on either platform: a control's presence, its state, the screen around it | Maestro, selectors |
| is best evaluated by how a screen looks: a simple screen, or any content the view hierarchy doesn't describe well, such as WebViews, maps, media or custom-drawn views | Maestro, screenshot assertions |
| starts as a rule in the spreadsheet | Generated by an agent through MCP, gated by the validity checks |
| needs to reach inside the app: push handling, background behavior, lifecycle events, faked responses | Native tests: Espresso on Android, in-process tests on iOS |
| needs iOS system integration: biometrics, Wallet, system alerts | XCUITest, or manual testing if there are only a few |

On iOS, the few cases that need XCUITest can be left to manual testing if there are only a handful of them. That manual testing avoids maintaining a different set of tests on one platform just for a few checks.

These cases don't change with every new role or control, so a few manual checks can keep up with them.

## Conclusion

Automating mobile UI screens with Maestro gives teams a level of consistency and coverage that manual testing cannot match. Mobile apps change often and screens behave differently for different roles. A person tapping through the UI can miss small details and those misses add up. A generated flow does the same check every time, on every build, and it never forgets what the rule says.

Once rules live in a spreadsheet and flows are generated from them, the test suite becomes predictable. A new control gets a new row and that row becomes a new test. A permission change updates the Expected value and the flow updates with it. Nothing waits for someone to rewrite a test by hand. The suite stays aligned with the product as long as the spreadsheet does.

This approach doesn't solve everything. The checks prove that a flow asserts something, not that it asserts the right thing. The tests that belong underneath the screen still have to be written. A green test only means something if you know what it checked. The spreadsheet row is still where that is decided.

Maestro makes this approach practical. It can launch the app, navigate through screens, and assert what should be visible or not visible. It works across platforms and across roles. Instead of long manual passes, the device runs the flows for you. Instead of checking one control at a time, the suite checks all of them on every build.

This is the strength of automation. It removes the repetitive parts of mobile testing and ties every check to a rule that someone wrote down. It gives teams confidence that the UI behaves the way it should, for every role, on every platform. It turns the spreadsheet into something more powerful, a single place where the product's behavior is defined, updated, and verified.

## About the Author

#### **Shoumik Chakravarty**
