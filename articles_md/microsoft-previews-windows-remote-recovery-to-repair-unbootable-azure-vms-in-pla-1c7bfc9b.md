---
title: "Microsoft Previews Windows Remote Recovery to Repair Unbootable Azure VMs in Place"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/azure-vm-remote-recovery/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Steef-Jan Wiggers"
published: "2026-12-14"
fetched_at: "2026-12-14T14:18:49+00:00"
tags: ["azure vm remote recovery", "Development", "Architecture & Design", "DevOps", "Cloud", "Resilience", "Incident Response", "Windows", "Microsoft Azure", "Virtual Machines"]
---

# Microsoft Previews Windows Remote Recovery to Repair Unbootable Azure VMs in Place

_Original: https://www.infoq.com/news/2026/12/azure-vm-remote-recovery/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Microsoft Previews Windows Remote Recovery to Repair Unbootable Azure VMs in Place

[Cloud](https://www.infoq.com/Cloud/)

[QCon AI Engineering Certification (online, Jan 21): Move important AI decisions forward.](https://certification.qconferences.com/ai-engineering?utm_source=infoq&utm_medium=referral&utm_campaign=topblackribbon_qcertification-ai27 )

Dec 14, 2026 4 min read

by

- [Steef-Jan Wiggers](https://www.infoq.com/profile/Steef%7EJan-Wiggers/)

#### Follow us on

Microsoft recently released a [public preview of Windows Remote Recovery for Azure VMs](https://techcommunity.microsoft.com/blog/azurecompute/announcing-public-preview-for-windows-remote-recovery-on-azure-vms/4576401), which lets a Windows virtual machine that fails to boot repair itself from the Windows Recovery Environment (WinRE) instead of having its OS disk attached to a separate repair VM. Fixes come either from Quick Machine Recovery (QMR) through Windows Update or from customer-authored remediation scripts published in Azure Compute Gallery.

An administrator facing a VM stuck at boot after a faulty driver or update typically turns to [Boot Diagnostics](https://learn.microsoft.com/en-us/azure/virtual-machines/boot-diagnostics), the [Serial Console](https://learn.microsoft.com/en-us/troubleshoot/azure/virtual-machines/windows/serial-console-windows), or the [az vm repair](https://learn.microsoft.com/en-us/troubleshoot/azure/virtual-machines/windows/repair-windows-vm-using-azure-virtual-machine-repair-commands) CLI extension, which creates a repair VM, attaches a copy of the broken OS disk, runs a fix, and swaps the disk back. Remote Recovery moves that work into the affected VM. According to the announcement, customers opt in while Windows and the Azure Guest Agent are still healthy, and Azure then provisions the Azure Windows Recovery Agent into WinRE. Enabling the feature does not reboot the VM or run a repair. After a supported boot failure, the VM starts WinRE instead of Windows, and the agent applies the available remediation.

The two remediation paths target different failures. [QMR](https://learn.microsoft.com/en-us/windows/configuration/quick-machine-recovery), which Microsoft introduced at Ignite 2024 as part of its [Windows Resiliency Initiative](https://www.microsoft.com/en-us/windows/business/windows-resiliency-initiative) after the July 2024 [CrowdStrike outage](https://www.infoq.com/news/2024/07/crowdstrike-bsod-global-incident/), scans Windows Update for a fix to broad, global issues, applies it, and restarts the VM, which requires connectivity from WinRE to Windows Update. Custom remediations are versioned packages with their own detection and repair logic, published as [Azure Compute Gallery](https://learn.microsoft.com/en-us/azure/virtual-machines/azure-compute-gallery) script versions. Administrators can pre-stage them on a healthy VM or submit them on demand while the VM sits in WinRE, an approach Microsoft suggests for narrower problems such as BCD corruption.

The [documentation](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/recovery-environment-for-vm/overview) lists Windows Startup Repair, an Azure VM recovery plugin that runs custom remediations against the offline OS disk, and a Boot Critical Updates plugin that fetches QMR fixes as the components involved.

The preview has no dedicated Azure CLI commands or SDK support, so the [deployment guide](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/recovery-environment-for-vm/deploy-vm) enables recovery through a recoveryProfile property in a VM create request body submitted with az rest:

```

{
  "properties": {
    "storageProfile": {
      "imageReference": {
        "publisher": "MicrosoftWindowsServer",
        "offer": "WindowsServer",
        "sku": "2025-datacenter-azure-edition",
        "version": "latest"
      }
    },
    "recoveryProfile": {
      "enableWindowsRecovery": true
    }
  }
}
```

Administrators can then confirm that Azure installed the recovery extension through the VM instance view:

```

az vm get-instance-view --subscription '<subscription-id>' `
    --resource-group '<resource-group>' --name '<vm-name>' `
    --query "instanceView.extensions[?name=='WindowsRecoveryExtension'].{name:name,provisioningState:statuses[0].code}" `
    --output table
```

Setup resizes the existing OS partition to create a 1 GB recovery partition, and disabling recovery removes the WindowsRecoveryExtension without reclaiming that space. On Windows Server 2025, QMR cloud remediation is disabled by default and requires the October 2026 security update or later.

The documented scope is narrower than the announcement suggests, at least for custom remediations, whose eligibility the overview page describes as separate from QMR. The blog post lists Windows 11 and Windows Server 2025 in all Azure commercial regions, while the overview page currently supports only new, single VMs built from the Windows Server 2025 Datacenter Azure Edition image in East Asia, UK South, Central US, West Central US, and two EUAP canary regions.

Existing-VM onboarding, VM scale sets, Server Core, custom or gallery images, and ARM64 are not supported in the preview. Microsoft describes recovery as opt-in and best-effort and positions it as a complement to backups, disaster recovery, and safe deployment practices. No separate pricing has been announced, and the documentation states that VM, disk, snapshot, and storage charges still apply.

Microsoft also documents a [QMR test mode](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/recovery-environment-for-vm/test-quick-machine-recovery) that simulates a boot failure without damaging Windows. It applies only to Windows client VMs enrolled in the Windows Insider Experimental channel and is not available on Windows Server 2025, the only image the remote recovery onboarding guide covers. Inside the test VM, two commands trigger the simulation:

```

reagentc.exe /SetRecoveryTestMode
reagentc.exe /BootToRe
```

After a restart, Boot Diagnostics shows the message [Test Mode] Diagnosing your PC, and a successful run returns the VM to Windows with a Quick machine recovery update recorded in its update history. Custom remediations are tested separately through the apply-remediation procedure.

Robert Milner, operations director at Italik, described the situation the feature targets in a [LinkedIn post](https://lnkd.in/p/ednFRY-P):

> An Azure VM that won't boot after a bad driver, update or config change is one of those jobs that always lands at the worst time. The usual tools to connect to and manage it may be gone too, and the fix normally means detaching the OS disk, attaching it to a repair VM, fixing it offline and swapping it back.

He read the broader scope in the announcement as applying to QMR, with the narrower limits covering custom remediations, and stressed that the setup has to happen while the VM is healthy, advising administrators to try the preview in a lab "so it's in your runbooks before you need it."

In a [post summarizing the Ignite infrastructure announcements](https://techcommunity.microsoft.com/blog/azurecompute/ignite-2026-the-next-era-of-ai-starts-with-the-infrastructure-beneath-it/4574943), Arun Kishan, technical fellow and corporate vice president of Azure Compute, wrote that with the preview, "supported Windows VMs can be prepared in advance with a built-in recovery path."

The company recommends testing the preview only on disposable, non-production VMs with verified backups and a rollback plan. The documentation covers [applying custom remediations](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/recovery-environment-for-vm/apply-remediation) and [monitoring recovery](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/recovery-environment-for-vm/monitor-recovery) through the VM instance view.

## About the Author

#### **Steef-Jan Wiggers**
