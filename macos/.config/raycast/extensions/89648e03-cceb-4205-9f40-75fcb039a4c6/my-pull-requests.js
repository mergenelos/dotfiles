"use strict";var La=Object.create;var ze=Object.defineProperty;var Va=Object.getOwnPropertyDescriptor;var Na=Object.getOwnPropertyNames;var Fa=Object.getPrototypeOf,ka=Object.prototype.hasOwnProperty;var ja=(e,o)=>{for(var t in o)ze(e,t,{get:o[t],enumerable:!0})},vt=(e,o,t,n)=>{if(o&&typeof o=="object"||typeof o=="function")for(let r of Na(o))!ka.call(e,r)&&r!==t&&ze(e,r,{get:()=>o[r],enumerable:!(n=Va(o,r))||n.enumerable});return e};var ht=(e,o,t)=>(t=e!=null?La(Fa(e)):{},vt(o||!e||!e.__esModule?ze(t,"default",{value:e,enumerable:!0}):t,e)),za=e=>vt(ze({},"__esModule",{value:!0}),e);var Un={};ja(Un,{default:()=>xn});module.exports=za(Un);var ke=require("@raycast/api"),Oa=require("@raycast/utils"),Ba=require("react");var le=require("@raycast/api");var M=require("@raycast/api"),te=require("@raycast/utils"),Ae=require("react");var Vt=require("@octokit/rest"),Nt=require("@raycast/api"),Ft=require("@raycast/utils"),kt=require("graphql-request");var d=ht(require("graphql-tag")),we=d.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,Ga=d.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${we}
`,ae=d.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,Oe=d.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${ae}
`,Be=d.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${Oe}
  ${we}
  ${ae}
`,Ha=d.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${Oe}
  ${we}
  ${ae}
`,Tt=d.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,wt=d.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,Ot=d.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Qa=d.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,Bt=d.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${Oe}
  ${Qa}
`,st=d.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 0) {
      totalCount
    }
    latestOpinionatedReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    latestReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${we}
  ${Oe}
  ${ae}
`,$a=d.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    latestOpinionatedReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    latestReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${we}
  ${Oe}
  ${ae}
`,Wa=d.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,qt=d.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,ut=d.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,Ka=d.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Ya=d.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,Xa=d.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Za=d.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Ja=d.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Ga}
`,er=d.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,tr=d.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${ae}
`,ar=d.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,rr=d.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Ha}
`,nr=d.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Be}
`,or=d.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${Be}
`,ir=d.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,sr=d.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,ur=d.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,pr=d.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,lr=d.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,cr=d.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${Be}
`,yr=d.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Tt}
`,dr=d.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${wt}
`,Sr=d.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Tt}
  ${wt}
`,br=d.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Ot}
`,Ir=d.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Ot}
`,gr=d.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Mr=d.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${Bt}
`,mr=d.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${st}
`,Rr=d.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${$a}
`,Ar=d.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${ae}
`,Pr=d.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,Er=d.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Wa}
`,Cr=d.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,fr=d.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Dr=d.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,_r=d.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,xr=d.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Ur=d.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,vr=d.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,hr=d.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Tr=d.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,wr=d.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Or=d.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Br=d.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,qr=d.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Lr=d.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,Vr=d.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${st}
`,Nr=d.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${ut}
`,Fr=d.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${ut}
`,kr=d.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,jr=d.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,zr=d.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${qt}
  ${ae}
`,Gr=d.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${qt}
`,Hr=d.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${Be}
`,Qr=d.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${Ka}
`,$r=d.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Wr=d.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Kr=d.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${ut}
`,Yr=d.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${ae}
  ${Bt}
`,Xr=d.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${ae}
`,Zr=d.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,Jr=d.default`
  query widgetItem($nodeId: ID!) {
    node(id: $nodeId) {
      __typename
      ... on PullRequest {
        ...PullRequestFields
      }
      ... on Issue {
        ...IssueFields
      }
    }
  }
  ${st}
  ${Be}
`,en=(e,o,t,n)=>e();function Lt(e,o=en){return{createLinkedBranch(t,n,r){return o(a=>e.request({document:Ya,variables:t,requestHeaders:{...n,...a},signal:r}),"createLinkedBranch","mutation",t)},createRef(t,n,r){return o(a=>e.request({document:Xa,variables:t,requestHeaders:{...n,...a},signal:r}),"createRef","mutation",t)},deleteLinkedBranch(t,n,r){return o(a=>e.request({document:Za,variables:t,requestHeaders:{...n,...a},signal:r}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,n,r){return o(a=>e.request({document:Ja,variables:t,requestHeaders:{...n,...a},signal:r}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,n,r){return o(a=>e.request({document:er,variables:t,requestHeaders:{...n,...a},signal:r}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,n,r){return o(a=>e.request({document:tr,variables:t,requestHeaders:{...n,...a},signal:r}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,n,r){return o(a=>e.request({document:ar,variables:t,requestHeaders:{...n,...a},signal:r}),"repositoryProjectsForIssues","query",t)},issueDetails(t,n,r){return o(a=>e.request({document:rr,variables:t,requestHeaders:{...n,...a},signal:r}),"issueDetails","query",t)},searchIssues(t,n,r){return o(a=>e.request({document:nr,variables:t,requestHeaders:{...n,...a},signal:r}),"searchIssues","query",t)},issueByNumber(t,n,r){return o(a=>e.request({document:or,variables:t,requestHeaders:{...n,...a},signal:r}),"issueByNumber","query",t)},closeIssue(t,n,r){return o(a=>e.request({document:ir,variables:t,requestHeaders:{...n,...a},signal:r}),"closeIssue","mutation",t)},reopenIssue(t,n,r){return o(a=>e.request({document:sr,variables:t,requestHeaders:{...n,...a},signal:r}),"reopenIssue","mutation",t)},changeIssueAssignees(t,n,r){return o(a=>e.request({document:ur,variables:t,requestHeaders:{...n,...a},signal:r}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,n,r){return o(a=>e.request({document:pr,variables:t,requestHeaders:{...n,...a},signal:r}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,n,r){return o(a=>e.request({document:lr,variables:t,requestHeaders:{...n,...a},signal:r}),"addIssueToProject","mutation",t)},createIssue(t,n,r){return o(a=>e.request({document:cr,variables:t,requestHeaders:{...n,...a},signal:r}),"createIssue","mutation",t)},searchIssueMentions(t,n,r){return o(a=>e.request({document:yr,variables:t,requestHeaders:{...n,...a},signal:r}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,n,r){return o(a=>e.request({document:dr,variables:t,requestHeaders:{...n,...a},signal:r}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,n,r){return o(a=>e.request({document:Sr,variables:t,requestHeaders:{...n,...a},signal:r}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,n,r){return o(a=>e.request({document:br,variables:t,requestHeaders:{...n,...a},signal:r}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,n,r){return o(a=>e.request({document:Ir,variables:t,requestHeaders:{...n,...a},signal:r}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,n,r){return o(a=>e.request({document:gr,variables:t,requestHeaders:{...n,...a},signal:r}),"changeProjectStatus","mutation",t)},projectDetails(t,n,r){return o(a=>e.request({document:Mr,variables:t,requestHeaders:{...n,...a},signal:r}),"projectDetails","query",t)},searchPullRequests(t,n,r){return o(a=>e.request({document:mr,variables:t,requestHeaders:{...n,...a},signal:r}),"searchPullRequests","query",t)},pullRequestDetails(t,n,r){return o(a=>e.request({document:Rr,variables:t,requestHeaders:{...n,...a},signal:r}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,n,r){return o(a=>e.request({document:Ar,variables:t,requestHeaders:{...n,...a},signal:r}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,n,r){return o(a=>e.request({document:Pr,variables:t,requestHeaders:{...n,...a},signal:r}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,n,r){return o(a=>e.request({document:Er,variables:t,requestHeaders:{...n,...a},signal:r}),"pullRequestCommits","query",t)},closePullRequest(t,n,r){return o(a=>e.request({document:Cr,variables:t,requestHeaders:{...n,...a},signal:r}),"closePullRequest","mutation",t)},reopenPullRequest(t,n,r){return o(a=>e.request({document:fr,variables:t,requestHeaders:{...n,...a},signal:r}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,n,r){return o(a=>e.request({document:Dr,variables:t,requestHeaders:{...n,...a},signal:r}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,n,r){return o(a=>e.request({document:_r,variables:t,requestHeaders:{...n,...a},signal:r}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,n,r){return o(a=>e.request({document:xr,variables:t,requestHeaders:{...n,...a},signal:r}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,n,r){return o(a=>e.request({document:Ur,variables:t,requestHeaders:{...n,...a},signal:r}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,n,r){return o(a=>e.request({document:vr,variables:t,requestHeaders:{...n,...a},signal:r}),"addPullRequestToProject","mutation",t)},requestReview(t,n,r){return o(a=>e.request({document:hr,variables:t,requestHeaders:{...n,...a},signal:r}),"requestReview","mutation",t)},mergePullRequest(t,n,r){return o(a=>e.request({document:Tr,variables:t,requestHeaders:{...n,...a},signal:r}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,n,r){return o(a=>e.request({document:wr,variables:t,requestHeaders:{...n,...a},signal:r}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,n,r){return o(a=>e.request({document:Or,variables:t,requestHeaders:{...n,...a},signal:r}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,n,r){return o(a=>e.request({document:Br,variables:t,requestHeaders:{...n,...a},signal:r}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,n,r){return o(a=>e.request({document:qr,variables:t,requestHeaders:{...n,...a},signal:r}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,n,r){return o(a=>e.request({document:Lr,variables:t,requestHeaders:{...n,...a},signal:r}),"createPullRequest","mutation",t)},initPullRequest(t,n,r){return o(a=>e.request({document:Vr,variables:t,requestHeaders:{...n,...a},signal:r}),"initPullRequest","mutation",t)},searchRepositories(t,n,r){return o(a=>e.request({document:Nr,variables:t,requestHeaders:{...n,...a},signal:r}),"searchRepositories","query",t)},myLatestRepositories(t,n,r){return o(a=>e.request({document:Fr,variables:t,requestHeaders:{...n,...a},signal:r}),"myLatestRepositories","query",t)},milestonesForRepository(t,n,r){return o(a=>e.request({document:kr,variables:t,requestHeaders:{...n,...a},signal:r}),"milestonesForRepository","query",t)},commentsForPullRequest(t,n,r){return o(a=>e.request({document:jr,variables:t,requestHeaders:{...n,...a},signal:r}),"commentsForPullRequest","query",t)},dataForRepository(t,n,r){return o(a=>e.request({document:zr,variables:t,requestHeaders:{...n,...a},signal:r}),"dataForRepository","query",t)},searchRepositoryBranches(t,n,r){return o(a=>e.request({document:Gr,variables:t,requestHeaders:{...n,...a},signal:r}),"searchRepositoryBranches","query",t)},repositoryIssues(t,n,r){return o(a=>e.request({document:Hr,variables:t,requestHeaders:{...n,...a},signal:r}),"repositoryIssues","query",t)},repositoryReleases(t,n,r){return o(a=>e.request({document:Qr,variables:t,requestHeaders:{...n,...a},signal:r}),"repositoryReleases","query",t)},addStar(t,n,r){return o(a=>e.request({document:$r,variables:t,requestHeaders:{...n,...a},signal:r}),"addStar","mutation",t)},removeStar(t,n,r){return o(a=>e.request({document:Wr,variables:t,requestHeaders:{...n,...a},signal:r}),"removeStar","mutation",t)},myStarredRepositories(t,n,r){return o(a=>e.request({document:Kr,variables:t,requestHeaders:{...n,...a},signal:r}),"myStarredRepositories","query",t)},getViewer(t,n,r){return o(a=>e.request({document:Yr,variables:t,requestHeaders:{...n,...a},signal:r}),"getViewer","query",t)},getViewerStats(t,n,r){return o(a=>e.request({document:Xr,variables:t,requestHeaders:{...n,...a},signal:r}),"getViewerStats","query",t)},getViewerStatsDetails(t,n,r){return o(a=>e.request({document:Zr,variables:t,requestHeaders:{...n,...a},signal:r}),"getViewerStatsDetails","query",t)},widgetItem(t,n,r){return o(a=>e.request({document:Jr,variables:t,requestHeaders:{...n,...a},signal:r}),"widgetItem","query",t)}}}var pt=null,lt=null,jt=null,tn=(0,Nt.getPreferenceValues)();function an({token:e,type:o}){let t=o==="personal"?`token ${e}`:`bearer ${e}`;jt=e,pt=Lt(new kt.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),lt=new Vt.Octokit({auth:e})}var zt=Ft.OAuthService.github({personalAccessToken:tn.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:an});function C(){if(!pt||!lt)throw new Error("GitHub clients not initialized");return{github:pt,octokit:lt,token:jt}}var R=require("@raycast/api"),Ma=require("@raycast/utils"),ma=require("date-fns");var v=require("@raycast/api");function Ge(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}var Ce={CHANGES_REQUESTED:{icon:"XMarkCircle",color:"Red",text:"Changes Requested",tooltip:"Changes requested"},APPROVED:{icon:"CheckCircle",color:"Green",text:"Approved",tooltip:"Approved"},COMMENTED:{icon:"Message",color:"Blue",text:"Commented",tooltip:"Reviewed (commented)"},REVIEW_REQUIRED:{icon:"Eye",color:"Yellow",text:"Review Required",tooltip:"Review required"}};function Gt(e){return e?e.__typename==="Bot"||!!e.login?.toLowerCase().endsWith("[bot]"):!1}function fe(e){return e?e.toLowerCase():null}function Ht(e,o){if(!e||!o)return!1;if(e.id&&o.id&&e.id===o.id)return!0;let t=fe(e.login),n=fe(o.login);return!!(t&&n&&t===n)}function He(e){if(e.reviewDecision==="CHANGES_REQUESTED")return Ce.CHANGES_REQUESTED;if(e.reviewDecision==="APPROVED")return Ce.APPROVED;let o=(e.latestOpinionatedReviews?.nodes??[]).filter(s=>s!=null),t=!1,n=!1,r=new Set,a=new Set;for(let s of o){if(s.state==="CHANGES_REQUESTED")t=!0;else if(s.state==="APPROVED")n=!0;else continue;s.author?.id&&r.add(s.author.id);let c=fe(s.author?.login);c&&a.add(c)}return t?Ce.CHANGES_REQUESTED:e.reviewDecision==null&&n?Ce.APPROVED:(e.latestReviews?.nodes??[]).filter(s=>s!=null).some(s=>{if(s.state!=="COMMENTED"||!s.author||Ht(s.author,e.author)||Gt(s.author)||s.author.id&&r.has(s.author.id))return!1;let c=fe(s.author.login);return!(c&&a.has(c))})?Ce.COMMENTED:e.reviewDecision==="REVIEW_REQUIRED"||(e.reviewRequests?.totalCount??0)>0?Ce.REVIEW_REQUIRED:null}function Qt(e){let o=[],t=[],n=[],r=[],a=new Set,b=new Set,p=u=>{if(!u)return!1;if(u.id&&a.has(u.id))return!0;let y=fe(u.login);return!!(y&&b.has(y))},s=u=>{if(!u)return;u.id&&a.add(u.id);let y=fe(u.login);y&&b.add(y)};for(let u of e.reviewRequests?.nodes??[]){let y=u?.requestedReviewer;if(!y||!("id"in y)||!y.id)continue;let m;"userName"in y&&(m=y.userName),"teamName"in y&&(m=y.teamName);let E;"githubUsername"in y&&(E=y.githubUsername);let g;"userAvatarURL"in y&&(g=y.userAvatarURL),"teamAvatarURL"in y&&(g=y.teamAvatarURL);let V={id:y.id,name:m,login:E,avatarUrl:g};p(V)||(s(V),r.push(V))}let c=0;for(let u of e.latestOpinionatedReviews?.nodes??[]){if(!u||u.state!=="CHANGES_REQUESTED"&&u.state!=="APPROVED"||p(u.author))continue;s(u.author);let y={id:u.author?.id??u.author?.login??`unknown-reviewer-${++c}`,name:u.author?.name,login:u.author?.login,avatarUrl:u.author?.avatarUrl};u.state==="CHANGES_REQUESTED"?o.push(y):t.push(y)}for(let u of e.latestReviews?.nodes??[])!u||u.state!=="COMMENTED"||!u.author||Ht(u.author,e.author)||Gt(u.author)||p(u.author)||(s(u.author),n.push({id:u.author.id??u.author.login??`unknown-commenter-${++c}`,name:u.author.name,login:u.author.login,avatarUrl:u.author.avatarUrl}));return{changesRequested:o,approved:t,commented:n,pending:r}}var qe=require("@raycast/api");function B(e){return e?{icon:{source:e.avatarUrl??qe.Icon.Person,mask:qe.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:qe.Icon.Person,text:"Unknown"}}function Qe(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let o=e;throw new Error(`Unknown merge method: ${o}`)}}}function Le(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:v.Color.Purple},text:"Merged",color:v.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:v.Color.Red},text:"Closed",color:v.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:v.Color.SecondaryText},text:"Draft",color:v.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:v.Color.Orange},text:"In Merge Queue",color:v.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:v.Color.Green},text:"Open",color:v.Color.Green}}function $e(e){return B(e.author)}function Wt(e){let o=e.comments.totalCount,t=e.reviews?.nodes?.reduce((r,a)=>r+(a?.bodyText===""?0:1),0)??0,n=e.reviewThreads.nodes?.map(r=>r?.comments.totalCount??0).reduce((r,a)=>r+a,0)??0;return o+t+n}function We(e){let o=Ge(e);return o?{icon:v.Icon[o.icon],tooltip:`Checks: ${o.text}`}:null}function Kt(e){switch(e){case"added":return{icon:{source:v.Icon.PlusCircle,tintColor:v.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:v.Icon.MinusCircle,tintColor:v.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:v.Icon.ArrowRight,tintColor:v.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:v.Icon.CopyClipboard,tintColor:v.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:v.Icon.Circle,tintColor:v.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:v.Icon.Pencil,tintColor:v.Color.Orange},tooltip:"Changed"};default:return{icon:{source:v.Icon.Pencil,tintColor:v.Color.Orange},tooltip:"Modified"}}}var ct=400;function Yt(e){let o=e.split(`
`);return o.length<=ct?{patch:e,remainingLines:0}:{patch:o.slice(0,ct).join(`
`),remainingLines:o.length-ct}}function Xt(e){let o=He(e);return o?{icon:{source:v.Icon[o.icon],tintColor:v.Color[o.color]},tooltip:o.tooltip}:null}var Zt=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Jt="sort:updated-desc";function Y(e,o,{suffix:t="s",withNumber:n=!1}={}){let r=`${o}${e!==1?t:""}`;return n?`${e} ${r}`:r}var ea=require("@raycast/utils");function re(){let{github:e}=C(),{data:o}=(0,ea.useCachedPromise)(async()=>(await e.getViewer()).viewer);return o}var i=require("@raycast/api"),_e=require("@raycast/utils"),De=require("react");function P(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var w=require("@raycast/api"),Ke=require("@raycast/utils");var ne=require("react/jsx-runtime");function yt({pullRequest:e,mutate:o}){let{github:t}=C(),{pop:n}=(0,w.useNavigation)(),{handleSubmit:r,itemProps:a}=(0,Ke.useForm)({async onSubmit(b){try{await(0,w.showToast)({style:w.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:b.comment,event:b.event}),await o(),n(),await(0,w.showToast)({style:w.Toast.Style.Success,title:"Review added"})}catch(p){await(0,w.showToast)({style:w.Toast.Style.Failure,title:"Failed to add review",message:P(p)})}},validation:{comment:Ke.FormValidation.Required}});return(0,ne.jsxs)(w.Form,{actions:(0,ne.jsx)(w.ActionPanel,{children:(0,ne.jsx)(w.Action.SubmitForm,{title:"Submit",icon:w.Icon.Plus,onSubmit:r})}),children:[(0,ne.jsx)(w.Form.TextArea,{...a.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,ne.jsxs)(w.Form.Dropdown,{...a.event,title:"Review Type",children:[(0,ne.jsx)(w.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,ne.jsx)(w.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,ne.jsx)(w.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var ca=require("node:child_process"),It=require("node:fs"),ya=ht(require("node:path")),da=require("node:util"),f=require("@raycast/api"),me=require("@raycast/utils");function ta(e,o){let t=e.trim(),n=/^[^@/\s]+@github\.com:(.+)$/i.exec(t),r,a;if(n)r="ssh",a=n[1];else{let p;try{p=new URL(t)}catch{return}if(p.hostname.toLowerCase()!=="github.com")return;if(p.protocol==="ssh:")r="ssh";else if(p.protocol==="https:")r="https";else return;a=p.pathname}return a.replace(/^\/+|\/+$/g,"").replace(/\.git$/i,"").toLowerCase()===o.toLowerCase()?r:void 0}var St=require("node:child_process");var na=require("node:util"),X=require("@raycast/api"),rn=require("@raycast/utils");function aa(e,o,t){if(t)return`repo:${t}`;let n=o.filter(Boolean);return e==="all"?"":e==="exclude"?n.map(r=>`-repo:${r}`).join(" "):n.map(r=>`repo:${r}`).join(" ")}var yo=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:X.Color.PrimaryText},shortcut:X.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:X.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:X.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:X.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:X.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:X.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:X.Color.PrimaryText}}];var nn=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],on=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],sn=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],So=nn[0].value,bo=on[0].value,Io=sn[0].value;var oa=["git","gh"],ia={git:"Git",gh:"GitHub CLI"};var sa=(e,o,t)=>{let n=t?.gitFlags??[],r=t?.targetDir??"",a=["clone",...n,bt(e,o)];return r&&a.push(r),a},ua=(e,o)=>{let t=o?.gitFlags??[],n=o?.targetDir??"",r=["repo","clone",e];return n&&r.push(n),t.length>0&&r.push("--",...t),r},dt=(0,na.promisify)(St.execFile),un=["/gh","\\gh","/gh.exe","\\gh.exe"],Ve="\x1B",ra="\x07",pn=new RegExp(`${Ve}][^${ra}${Ve}]*(?:${ra}|${Ve}\\\\)`,"g"),ln=new RegExp(`${Ve}\\[[0-9;?]*[A-Za-z]`,"g"),cn=new RegExp(`${Ve}\\([0-9A-Za-z]`,"g");function yn(e){let o=e.replace(pn,"").replace(ln,"").replace(cn,"");for(let t of o.split(/\r?\n/)){let n=t.trim();if(!(!n||/^(alias|builtin|function)\s/i.test(n))&&un.some(r=>n.endsWith(r)))return n}}async function dn(){let e=process.env.SHELL;if(e)for(let o of["-l","-i"])try{let{stdout:t}=await dt(e,[o,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),n=yn(t.toString());if(n)return n}catch{}return"gh"}async function pa(){let e=await dn();try{await dt(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await dt(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var bt=(e,o)=>o==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;function la(e,o,t){return aa(e,o,t)}var pe=require("react/jsx-runtime");function Ye(e){return{title:"Copy Error",onAction:()=>f.Clipboard.copy(e)}}function gt({pullRequest:e}){let{repositoryCloneProtocol:o}=(0,f.getPreferenceValues)(),{itemProps:t,handleSubmit:n}=(0,me.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(r){let a=e.repository.name,b=e.repository.nameWithOwner,p=ya.default.join(r.clonePath[0],a),s=(0,da.promisify)(ca.execFile);try{await(0,f.showToast)({title:`Checking out PR #${e.number}`,style:f.Toast.Style.Animated});let c;if(r.checkoutTool==="gh"){let u=await pa();if(!u.available){let y=u.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,me.showFailureToast)(y,{title:u.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:Ye(y)});return}(0,It.existsSync)(p)||(await(0,f.showToast)({title:`Cloning ${b}`,message:`to ${p}`,style:f.Toast.Style.Animated}),await s(u.executable,ua(b,{targetDir:p}))),await(0,f.showToast)({title:`Checking out PR #${e.number}`,message:`in ${p}`,style:f.Toast.Style.Animated}),await s(u.executable,["pr","checkout",String(e.number),"--repo",b],{cwd:p}),c=`Checked out PR #${e.number} in ${a}`}else{(0,It.existsSync)(p)||(await(0,f.showToast)({title:`Cloning ${b}`,message:`to ${p}`,style:f.Toast.Style.Animated}),await s("git",sa(b,o,{targetDir:p}))),await(0,f.showToast)({title:`Checking out PR #${e.number}`,message:`in ${p}`,style:f.Toast.Style.Animated});let u=await s("git",["config","--get-all","remote.origin.url"],{cwd:p}).then(({stdout:E})=>E.split(`
`)[0].trim()).catch(()=>""),y=ta(u,b)==="ssh"?"ssh":o,m=bt(b,y);await s("git",["fetch",m,`refs/pull/${e.number}/head`],{cwd:p}),await s("git",["switch","--detach","FETCH_HEAD"],{cwd:p}),c=`Checked out PR #${e.number} (detached HEAD)`}await(0,f.open)(p),await(0,f.popToRoot)(),await(0,f.showHUD)(c)}catch(c){let u=c instanceof Error?c.message:String(c);if(u.includes("Repository not found")){await(0,me.showFailureToast)(c,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:Ye(u)});return}if(u.includes("already exists")){await(0,me.showFailureToast)(c,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:Ye(u)});return}await(0,me.showFailureToast)(c,{title:"Failed checking out pull request",primaryAction:Ye(u)})}}});return(0,pe.jsxs)(f.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,pe.jsx)(f.ActionPanel,{children:(0,pe.jsx)(f.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:n})}),children:[(0,pe.jsx)(f.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,pe.jsx)(f.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,pe.jsx)(f.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:oa.map(r=>(0,pe.jsx)(f.Form.Dropdown.Item,{value:r,title:ia[r]},r))})]})}var G=require("@raycast/api"),Sa=require("@raycast/utils"),Xe=require("date-fns");var J=require("react/jsx-runtime");function Mt({pullRequest:e}){let{github:o}=C(),{data:t,isLoading:n,pagination:r}=(0,Sa.useCachedPromise)(b=>async({cursor:p})=>{let c=(await o.pullRequestCommits({nodeId:b.id,numberOfItems:25,before:p})).node,u=c.commits.nodes?.filter(y=>y!=null)??[];return u.sort((y,m)=>{let E=y.commit.authoredDate,g=m.commit.authoredDate;return(0,Xe.compareDesc)(new Date(E),new Date(g))}),{data:u,hasMore:c.commits.pageInfo.hasPreviousPage,cursor:c.commits.pageInfo.startCursor??void 0}},[e]),a=[...new Map((t??[]).map(b=>[b.commit.id,b])).values()];return(0,J.jsx)(G.List,{navigationTitle:`#${e.number} Commits`,isLoading:n,pagination:r,children:a.map(b=>{let p=b.commit,s=new Date(p.authoredDate),c=[{date:s,tooltip:(0,Xe.format)(s,"EEEE d MMMM yyyy 'at' HH:mm")}];if(p.statusCheckRollup?.state){let y=We(p.statusCheckRollup.state);y&&c.unshift(y)}let u;if(p.author){let y={source:p.author.avatarUrl,mask:G.Image.Mask.Circle};u=p.author.name?{value:y,tooltip:p.author.name}:y}return(0,J.jsx)(G.List.Item,{title:p.message,subtitle:{value:p.abbreviatedOid,tooltip:p.oid},accessories:c,...u?{icon:u}:{},actions:(0,J.jsxs)(G.ActionPanel,{children:[(0,J.jsx)(G.Action.OpenInBrowser,{title:"Open Commit in Browser",url:p.url}),(0,J.jsx)(G.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:p.treeUrl}),(0,J.jsxs)(G.ActionPanel.Section,{children:[(0,J.jsx)(G.Action.CopyToClipboard,{content:p.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,J.jsx)(G.Action.CopyToClipboard,{content:p.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,J.jsx)(G.Action.CopyToClipboard,{content:p.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,J.jsx)(G.Action.CopyToClipboard,{content:p.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},p.id)})})}var Ia=require("node:crypto"),q=require("@raycast/api"),Ze=require("@raycast/utils");var H=require("react/jsx-runtime"),ba=100,Sn=4;function mt({pullRequest:e}){let{octokit:o}=C(),{data:t,isLoading:n,pagination:r}=(0,Ze.useCachedPromise)((p,s,c)=>async({page:u})=>{let{data:y}=await o.pulls.listFiles({owner:p,repo:s,pull_number:c,per_page:ba,page:u+1});return{data:y,hasMore:y.length===ba}},[e.repository.owner.login,e.repository.name,e.number],{async onError(p){await(0,Ze.showFailureToast)(p,{title:"Failed loading changed files"})}}),a=t??[],b="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,H.jsxs)(q.List,{isLoading:n,isShowingDetail:n||a.length>0,pagination:r,navigationTitle:`#${e.number} Diff`,children:[(0,H.jsx)(q.List.Section,{title:Y(a.length,"file",{withNumber:!0}),subtitle:b,children:a.map(p=>{let s=Kt(p.status);return(0,H.jsx)(q.List.Item,{title:p.filename,icon:{value:s.icon,tooltip:s.tooltip},subtitle:p.previous_filename?{value:p.previous_filename,tooltip:`${p.previous_filename} \u2192 ${p.filename}`}:void 0,accessories:[{text:{value:`+${p.additions}`,color:q.Color.Green}},{text:{value:`\u2212${p.deletions}`,color:q.Color.Red}}],detail:(0,H.jsx)(q.List.Item.Detail,{markdown:bn(p)}),actions:(0,H.jsxs)(q.ActionPanel,{title:p.filename,children:[(0,H.jsx)(q.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${gn(p.filename)}`}),(0,H.jsx)(q.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,H.jsxs)(q.ActionPanel.Section,{children:[(0,H.jsx)(q.Action.CopyToClipboard,{content:p.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),p.patch?(0,H.jsx)(q.Action.CopyToClipboard,{content:p.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},p.sha+p.filename)})}),(0,H.jsx)(q.List.EmptyView,{icon:q.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,H.jsx)(q.ActionPanel,{children:(0,H.jsx)(q.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function bn(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:o,remainingLines:t}=Yt(e.patch),n=In(o),r=`${n}diff
${o}
${n}`;return t===0?r:`${r}

_\u2026 truncated, ${Y(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function In(e){let o=0;for(let[t]of e.matchAll(/`+/g))o=Math.max(o,t.length);return"`".repeat(Math.max(Sn,o+1))}function gn(e){return(0,Ia.createHash)("sha256").update(e).digest("hex")}var W=require("@raycast/api"),oe=require("react/jsx-runtime"),Je=({sortQuery:e,setSortQuery:o,data:t})=>o?(0,oe.jsxs)(W.ActionPanel.Submenu,{title:"Sort by",icon:W.Icon.ArrowUp,shortcut:W.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:n})=>!n.startsWith("sort:reaction")).map(({title:n,value:r})=>(0,oe.jsx)(ga,{title:n,value:r,sortQuery:e??"",setSortQuery:o},r||"relevance")),t.some(({value:n})=>n.startsWith("sort:reaction"))&&(0,oe.jsx)(W.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:n})=>n.startsWith("sort:reaction")).map(({title:n,value:r})=>(0,oe.jsx)(ga,{title:n,value:r,sortQuery:e??"",setSortQuery:o},r))})]}):(0,oe.jsx)(oe.Fragment,{}),ga=({title:e,value:o,sortQuery:t,setSortQuery:n})=>(0,oe.jsx)(W.Action,{title:e,icon:t===o?{source:W.Icon.CheckCircle,tintColor:W.Color.Green}:W.Icon.Circle,onAction:()=>n(o)});var I=require("react/jsx-runtime");function Ne({pullRequest:e,viewer:o,mutateList:t,mutateDetail:n,children:r,sortQuery:a,setSortQuery:b}){let{github:p}=C();async function s(){t&&await t(),n&&await n()}async function c(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await p.reopenPullRequest({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(D){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed reopening pull request",message:P(D)})}}async function u(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await p.markPullRequestReadyForReview({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(D){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:P(D)})}}async function y(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await p.closePullRequest({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(D){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed closing pull request",message:P(D)})}}async function m(D){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await p.mergePullRequest({nodeId:e.id,method:D}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(j){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed merging pull request",message:P(j)})}}async function E(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await p.addPullRequestToMergeQueue({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(D){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:P(D)})}}async function g(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await p.removePullRequestFromMergeQueue({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(D){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:P(D)})}}async function V(D){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await p.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:D}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(j){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed enabling auto-merge",message:P(j)})}}async function k(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await p.disablePullRequestAutoMerge({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(D){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed disabling auto-merge",message:P(D)})}}async function Q(D){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Assigning to me"});let j=e.assignees.nodes?.filter($=>!!$).map($=>$?.id)??[];await p.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...j,D]}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Assigned to me"})}catch(j){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed assigning to me",message:P(j)})}}async function z(D){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Un-assigning from me"});let j=e.assignees.nodes?.filter($=>!!$).map($=>$?.id)??[];await p.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:j?.filter($=>$!==D)}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Un-assigned from me"})}catch(j){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed un-assigning from me",message:P(j)})}}let x=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",L=!e.closed&&!e.merged,O=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===o?.login:!1,Pe=L&&e.isDraft&&O,Se=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),be=L&&e.repository.autoMergeAllowed,Ee=x||be,je=B(o),h=e.assignees.nodes?.some(D=>D?.isViewer),{isOpenInBrowser:ee}=(0,i.getPreferenceValues)(),K=(0,I.jsx)(i.Action.OpenInBrowser,{url:e.permalink}),[Ie,ie]=ee?[K,r]:[r,K];return(0,I.jsxs)(i.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[Ie,ie,(0,I.jsx)(i.Action.Push,{icon:i.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,I.jsx)(yt,{pullRequest:e,mutate:s})}),(0,I.jsx)(i.Action.Push,{icon:{source:"commit.svg",tintColor:i.Color.PrimaryText},title:"See Commits",shortcut:i.Keyboard.Shortcut.Common.Copy,target:(0,I.jsx)(Mt,{pullRequest:e})}),(0,I.jsx)(i.Action.Push,{icon:i.Icon.CodeBlock,title:"View Diff",shortcut:i.Keyboard.Shortcut.Common.RemoveAll,target:(0,I.jsx)(mt,{pullRequest:e})}),(0,I.jsx)(i.Action.Push,{icon:i.Icon.Download,title:"Checkout Pull Request",shortcut:i.Keyboard.Shortcut.Common.OpenWith,target:(0,I.jsx)(gt,{pullRequest:e})}),Ee&&(0,I.jsxs)(i.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,I.jsx)(I.Fragment,{children:e.isInMergeQueue?(0,I.jsx)(i.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>g()}):x?(0,I.jsx)(i.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>E()}):null}):x?(0,I.jsxs)(I.Fragment,{children:[e.repository.mergeCommitAllowed?(0,I.jsx)(i.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>m("MERGE")}):null,e.repository.squashMergeAllowed?(0,I.jsx)(i.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>m("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,I.jsx)(i.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>m("REBASE")}):null]}):null,be&&!e.autoMergeRequest&&Se.length===1&&(0,I.jsx)(i.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},onAction:()=>V(Se[0])}),be&&!e.autoMergeRequest&&Se.length>1&&(0,I.jsx)(i.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},children:Se.map(D=>(0,I.jsx)(i.Action,{title:Qe(D),onAction:()=>V(D)},D))}),L&&e.autoMergeRequest&&(0,I.jsx)(i.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},onAction:()=>k()})]}),(0,I.jsxs)(i.ActionPanel.Section,{children:[(0,I.jsx)(Mn,{pullRequest:e,mutate:s}),o?(0,I.jsx)(i.Action,{title:h?"Unassign from Me":"Assign to Me",icon:je.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>h?z(o.id):Q(o.id)}):null,(0,I.jsx)(mn,{pullRequest:e,mutate:s}),(0,I.jsx)(Rn,{pullRequest:e,mutate:s}),(0,I.jsx)(An,{pullRequest:e,mutate:s}),(0,I.jsx)(Pn,{pullRequest:e,mutate:s})]}),(0,I.jsxs)(i.ActionPanel.Section,{children:[Pe?(0,I.jsx)(i.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>u()}):null,e.closed&&!e.merged?(0,I.jsx)(i.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:i.Color.PrimaryText},onAction:()=>c()}):null,e.closed?null:(0,I.jsx)(i.Action,{title:"Close Pull Request",style:i.Action.Style.Destructive,icon:i.Icon.XMarkCircle,onAction:()=>y()})]}),(0,I.jsxs)(i.ActionPanel.Section,{children:[(0,I.jsx)(i.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,I.jsx)(i.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,I.jsx)(i.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,I.jsx)(i.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,I.jsx)(i.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,I.jsxs)(i.ActionPanel.Section,{children:[(0,I.jsx)(Je,{data:Zt,sortQuery:a,setSortQuery:b}),(0,I.jsx)(i.Action,{icon:i.Icon.ArrowClockwise,title:"Refresh",onAction:s,shortcut:i.Keyboard.Shortcut.Common.Refresh})]})]})}function Mn({pullRequest:e,mutate:o}){let{github:t}=C(),[n,r]=(0,De.useState)(!1),[a,b]=(0,De.useState)(""),{data:p,isLoading:s}=(0,_e.useCachedPromise)(async(u,y)=>t.repositoryCollaboratorsForPullRequests({owner:u.repository.owner.login,name:u.repository.name,pullRequestNumber:u.number,searchQuery:y}),[e,a],{execute:n});async function c({id:u,text:y}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Requesting review",message:y}),await t.requestReview({pullRequestId:e.id,collaboratorId:u}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Requested review",message:y})}catch(m){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed requesting review",message:P(m)})}}return(0,I.jsx)(i.ActionPanel.Submenu,{title:"Request Review",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>r(!0),onSearchTextChange:b,isLoading:s,children:p?.repository?.collaborators?.nodes?.filter(u=>!u?.isViewer).map(u=>{if(!u)return null;let y=B(u);return(0,I.jsx)(i.Action,{title:y.text,icon:y.icon,onAction:()=>c({id:u.id,text:y.text})},u.id)})})}function mn({pullRequest:e,mutate:o}){let{github:t}=C(),[n,r]=(0,De.useState)(!1),{data:a,isLoading:b}=(0,_e.useCachedPromise)(async s=>t.repositoryCollaboratorsForPullRequests({owner:s.repository.owner.login,name:s.repository.name,pullRequestNumber:s.number}),[e],{execute:n});async function p({id:s,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding assignee",message:c});let u=a?.repository?.pullRequest?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...u,s]}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added assignee",message:c})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding assignee",message:P(u)})}}return(0,I.jsx)(i.ActionPanel.Submenu,{title:"Add Assignee",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>r(!0),children:b?(0,I.jsx)(i.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(s=>{if(!s)return null;let c=B(s);return(0,I.jsx)(i.Action,{title:c.text,icon:c.icon,onAction:()=>p({id:s.id,text:c.text})},s.id)})})}function Rn({pullRequest:e,mutate:o}){let{github:t}=C(),[n,r]=(0,De.useState)(!1),{data:a,isLoading:b}=(0,_e.useCachedPromise)(async s=>t.repositoryProjectsForPullRequests({owner:s.repository.owner.login,name:s.repository.name,pullRequestNumber:s.number}),[e],{execute:n});async function p({id:s,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding to project",message:c}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:s}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added to project",message:c})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding to project",message:P(u)})}}return(0,I.jsx)(i.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>r(!0),children:b?(0,I.jsx)(i.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(s=>s?(0,I.jsx)(i.Action,{title:s.title,onAction:()=>p({id:s.id,text:s.title})},s.id):null)})}function An({pullRequest:e,mutate:o}){let{github:t}=C(),[n,r]=(0,De.useState)(!1),{data:a,isLoading:b}=(0,_e.useCachedPromise)(async c=>t.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[e],{execute:n});async function p(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing milestone",message:P(c)})}}async function s({id:c,text:u}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Setting milestone",message:u}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:c}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Milestone set",message:u})}catch(y){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed setting milestone",message:P(y)})}}return(0,I.jsx)(i.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>r(!0),children:b?(0,I.jsx)(i.Action,{title:"Loading\u2026"}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(i.Action,{title:"No Milestone",onAction:()=>p()}),a?.repository?.milestones?.nodes?.map(c=>c?(0,I.jsx)(i.Action,{title:c.title,onAction:()=>s({id:c.id,text:c.title}),autoFocus:e.milestone?.id===c.id},c.id):null)]})})}function Pn({pullRequest:e}){let{github:o}=C(),{data:t,isLoading:n}=(0,_e.useCachedPromise)(async r=>{let p=(await o.commentsForPullRequest({owner:r.repository.owner.login,name:r.repository.name,number:r.number}))?.repository?.pullRequest?.comments.nodes?.filter(u=>u?.author?.login==="vercel");return p?.length?p.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,I.jsx)(I.Fragment,{children:n?(0,I.jsx)(i.Action,{title:"Loading\u2026"}):t&&(0,I.jsx)(i.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:i.Color.PrimaryText}})})}var _=require("react/jsx-runtime");function Re({initialPullRequest:e,mutateList:o,isRoot:t=!1}){let{github:n}=C(),r=re(),{data:a,isLoading:b,mutate:p}=(0,Ma.useCachedPromise)(async g=>(await n.pullRequestDetails({nodeId:g})).node,[e.id],{initialData:e}),s=`# ${a.title}`;a?.body&&(s+=`

${a.body}`);let c=Le(a),u=He(a),y=Ge(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),m=$e(a),E=Qt(a);return(0,_.jsx)(R.Detail,{isLoading:b,markdown:s,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,_.jsxs)(R.Detail.Metadata,{children:[(0,_.jsx)(R.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,_.jsxs)(R.Detail.Metadata.TagList,{title:"Status",children:[(0,_.jsx)(R.Detail.Metadata.TagList.Item,{...c}),a.autoMergeRequest&&(0,_.jsx)(R.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:R.Color.Yellow})]}),u?(0,_.jsx)(R.Detail.Metadata.Label,{title:"Review",text:u.text,icon:{source:R.Icon[u.icon],tintColor:R.Color[u.color]}}):null,y?(0,_.jsx)(R.Detail.Metadata.Label,{title:"Checks",text:y.text,icon:R.Icon[y.icon]}):null,(0,_.jsx)(R.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,_.jsx)(R.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,_.jsx)(R.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,_.jsx)(R.Detail.Metadata.Label,{title:"Created",text:(0,ma.format)(new Date(a.createdAt),"dd MMM")}):null,(0,_.jsx)(R.Detail.Metadata.Label,{title:"Author",...m}),E.changesRequested.length>0?(0,_.jsx)(R.Detail.Metadata.TagList,{title:"Changes Requested",children:E.changesRequested.map(g=>(0,_.jsx)(R.Detail.Metadata.TagList.Item,{...B(g),color:R.Color.Red},g.id))}):null,E.approved.length>0?(0,_.jsx)(R.Detail.Metadata.TagList,{title:"Approved",children:E.approved.map(g=>(0,_.jsx)(R.Detail.Metadata.TagList.Item,{...B(g),color:R.Color.Green},g.id))}):null,E.commented.length>0?(0,_.jsx)(R.Detail.Metadata.TagList,{title:"Commented",children:E.commented.map(g=>(0,_.jsx)(R.Detail.Metadata.TagList.Item,{...B(g),color:R.Color.Blue},g.id))}):null,E.pending.length>0?(0,_.jsx)(R.Detail.Metadata.TagList,{title:"Pending Review",children:E.pending.map(g=>(0,_.jsx)(R.Detail.Metadata.TagList.Item,{...B(g),color:R.Color.Yellow},g.id))}):null,a.assignees&&a.assignees.totalCount>0?(0,_.jsx)(R.Detail.Metadata.TagList,{title:Y(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(g=>{if(!g)return null;let V=B(g);return(0,_.jsx)(R.Detail.Metadata.TagList.Item,{...V},g.id)})}):null,a.labels&&a.labels.totalCount>0?(0,_.jsx)(R.Detail.Metadata.TagList,{title:Y(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(g=>g?(0,_.jsx)(R.Detail.Metadata.TagList.Item,{text:g.name,color:g.color},g.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,_.jsx)(R.Detail.Metadata.TagList,{title:Y(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(g=>g?(0,_.jsx)(R.Detail.Metadata.TagList.Item,{text:g.title},g.id):null)}):null,a.milestone?(0,_.jsx)(R.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,_.jsx)(Ne,{pullRequest:a,viewer:r,mutateList:o,mutateDetail:p})})}var Ra=require("@raycast/utils");var et=(0,Ra.withAccessToken)(zt);var Aa=require("@raycast/utils");function tt(){let{github:e}=C(),n=["user:@me",...re()?.organizations?.nodes?.flatMap(r=>r?.login?[`org:${r.login}`]:[])??[]].join(" ");return(0,Aa.useCachedPromise)(async r=>{let b=(await Promise.allSettled(r.split(" ").map(p=>e.searchRepositories({query:`${p} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(p=>p.status==="fulfilled"?p.value.search.nodes:[]);return[...new Map(b.map(p=>[p.id,p])).values()].sort((p,s)=>new Date(s.updatedAt).getTime()-new Date(p.updatedAt).getTime())},[n])}var U=require("react/jsx-runtime"),Rt=e=>e?e.reduce((o,t)=>(t?.id&&t?.name&&o.push({id:t.id,name:t.name}),o),[]):[],Pa=(e,o,t)=>{if(!t||e.some(a=>a.name===t))return e;let r=o.find(a=>a.name===t);return r?[...e,r]:[...e,{id:`virtual-${t}`,name:t}]};function At({draftValues:e}){let{push:o}=(0,M.useNavigation)(),{data:t}=tt(),{github:n}=C(),[r,a]=(0,Ae.useState)(""),[b,p]=(0,Ae.useState)(""),{handleSubmit:s,itemProps:c,values:u,setValue:y,reset:m,focus:E}=(0,te.useForm)({async onSubmit(S){let T=await(0,M.showToast)({style:M.Toast.Style.Animated,title:"Creating pull request"});try{let ge=(await n.createPullRequest({repositoryId:S.repository,from:S.from,into:S.into,title:S.title,body:S.description,isDraft:S.draft}))?.createPullRequest?.pullRequest?.id;if(ge){let Me=await n.initPullRequest({pullRequestId:ge,reviewersIds:S.reviewers,assigneeIds:S.assignees,labelsIds:S.labels,milestoneId:S.milestone||null});await Promise.all(S.projects.map(Te=>n.addPullRequestToProject({pullRequestId:ge,projectId:Te})));let ue=Me?.updatePullRequest?.pullRequest;if(T.style=M.Toast.Style.Success,T.title="Created pull request",S.autoMerge)try{await n.enablePullRequestAutoMerge({nodeId:ge,mergeMethod:S.autoMergeMethod||Q[0]})}catch(Te){T.style=M.Toast.Style.Success,T.title="Created pull request, but auto-merge failed",T.message=P(Te)}ue&&(T.primaryAction={title:"Open Pull Request",shortcut:M.Keyboard.Shortcut.Common.OpenWith,onAction:()=>o((0,U.jsx)(Re,{initialPullRequest:ue}))},T.secondaryAction={title:"Copy URL",shortcut:M.Keyboard.Shortcut.Common.Copy,onAction:()=>M.Clipboard.copy(ue.permalink)})}m({title:"",from:"",into:"",draft:!1,autoMerge:!1,autoMergeMethod:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:""}),E("repository")}catch(se){T.style=M.Toast.Style.Failure,T.title="Failed creating pull request",T.message=P(se)}},initialValues:{repository:e?.repository??"",from:e?.from??"",into:e?.into??"",draft:e?.draft??!1,autoMerge:e?.autoMerge??!1,autoMergeMethod:e?.autoMergeMethod??"",title:e?.title??"",description:e?.description??"",reviewers:e?.reviewers??[],assignees:e?.assignees??[],labels:e?.labels??[],projects:e?.projects??[],milestone:e?.milestone??""},validation:{repository:te.FormValidation.Required,from:te.FormValidation.Required,into:te.FormValidation.Required,title:te.FormValidation.Required}}),{data:g,isLoading:V}=(0,te.useCachedPromise)(S=>{let T=t?.find(se=>se.id===S);return T?n.dataForRepository({owner:T.owner.login,name:T.name}):Promise.resolve(null)},[u.repository],{execute:!!u.repository}),k=g?.repository?.autoMergeAllowed??!1,Q=[g?.repository?.mergeCommitAllowed&&"MERGE",g?.repository?.squashMergeAllowed&&"SQUASH",g?.repository?.rebaseMergeAllowed&&"REBASE"].filter(Boolean),z=g?.repository?.defaultBranchRef,x=z?.name??"",L=g?.repository?.collaborators?.nodes,O=L?.filter(S=>!S?.isViewer),Pe=g?.repository?.labels?.nodes,Se=g?.repository?.projectsV2?.nodes,be=g?.repository?.milestones?.nodes,Ee=(S,T)=>{let se=t?.find(ge=>ge.id===S);return se?n.searchRepositoryBranches({owner:se.owner.login,name:se.name,query:T.trim()}):Promise.resolve(null)},{data:je,isLoading:h}=(0,te.useCachedPromise)(Ee,[u.repository,r],{execute:!!u.repository&&r.trim().length>0}),{data:ee,isLoading:K}=(0,te.useCachedPromise)(Ee,[u.repository,b],{execute:!!u.repository&&b.trim().length>0}),Ie=Rt(g?.repository?.refs?.nodes),ie=Rt(je?.repository?.refs?.nodes??g?.repository?.refs?.nodes),D=Pa(ie,Ie,u.from),j=Rt(ee?.repository?.refs?.nodes??g?.repository?.refs?.nodes),$=Pa(j.filter(S=>S.name!==u.from),Ie,u.into);return(0,Ae.useEffect)(()=>{let S=g?.repository?.pullRequestTemplates?.[0];S&&S.body&&!u.description&&y("description",S.body),z&&y("into",z.name)},[g]),(0,Ae.useEffect)(()=>{u.from&&u.into&&u.from===u.into&&(x&&x!==u.from?y("into",x):y("into",""))},[u.from,u.into,x]),(0,Ae.useEffect)(()=>{y("from",""),y("into",""),y("description",""),y("reviewers",[]),y("assignees",[]),y("labels",[]),y("projects",[]),y("milestone","")},[u.repository]),(0,U.jsxs)(M.Form,{actions:(0,U.jsx)(M.ActionPanel,{children:(0,U.jsx)(M.Action.SubmitForm,{onSubmit:s,title:"Create Pull Request"})}),enableDrafts:!0,isLoading:V,children:[(0,U.jsx)(M.Form.Dropdown,{...c.repository,title:"Repository",storeValue:!0,children:t?.map(S=>(0,U.jsx)(M.Form.Dropdown.Item,{title:S.nameWithOwner,value:S.id,icon:{source:S.owner.avatarUrl,mask:M.Image.Mask.Circle}},S.id))}),(0,U.jsx)(M.Form.Dropdown,{...c.from,title:"From",isLoading:h,throttle:!0,onSearchTextChange:a,children:D?D.map(S=>S?(0,U.jsx)(M.Form.Dropdown.Item,{title:S.name,value:S.name},S?.id):null):null}),(0,U.jsx)(M.Form.Dropdown,{...c.into,title:"Into",storeValue:!0,isLoading:K,throttle:!0,onSearchTextChange:p,children:$?$.map(S=>S?(0,U.jsx)(M.Form.Dropdown.Item,{title:S.name,value:S.name},S?.id):null):null}),(0,U.jsx)(M.Form.Checkbox,{...c.draft,label:"As draft"}),k&&(0,U.jsx)(M.Form.Checkbox,{...c.autoMerge,label:"Enable auto-merge"}),k&&u.autoMerge&&Q.length>1&&(0,U.jsx)(M.Form.Dropdown,{...c.autoMergeMethod,title:"Auto-merge Method",children:Q.map(S=>(0,U.jsx)(M.Form.Dropdown.Item,{title:Qe(S),value:S},S))}),(0,U.jsx)(M.Form.Separator,{}),(0,U.jsx)(M.Form.TextField,{...c.title,title:"Title",placeholder:"Pull request title"}),(0,U.jsx)(M.Form.TextArea,{...c.description,placeholder:"Pull request description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,U.jsx)(M.Form.TagPicker,{...c.reviewers,title:"Reviewers",children:O?.map(S=>{if(!S)return null;let T=B(S);return(0,U.jsx)(M.Form.TagPicker.Item,{icon:T.icon,title:T.text,value:S.id},S.id)})}),(0,U.jsx)(M.Form.TagPicker,{...c.assignees,title:"Assignees",children:L?.map(S=>{if(!S)return null;let T=B(S);return(0,U.jsx)(M.Form.TagPicker.Item,{icon:T.icon,title:T.text,value:S.id},S.id)})}),(0,U.jsx)(M.Form.TagPicker,{...c.labels,title:"Labels",children:Pe?.map(S=>S?(0,U.jsx)(M.Form.TagPicker.Item,{title:S.name,value:S.id,icon:{source:M.Icon.Dot,tintColor:S.color}},S.id):null)}),(0,U.jsx)(M.Form.TagPicker,{...c.projects,title:"Projects",children:Se?.map(S=>S?(0,U.jsx)(M.Form.TagPicker.Item,{title:S.title,value:S.id},S.id):null)}),(0,U.jsxs)(M.Form.Dropdown,{...c.milestone,title:"Milestone",children:[(0,U.jsx)(M.Form.Dropdown.Item,{value:"",title:"None"}),be?.map(S=>S?(0,U.jsx)(M.Form.Dropdown.Item,{title:S.title,value:S.id},S.id):null)]})]})}var Ai=et(At);var xe=require("react/jsx-runtime");function Pt({error:e}){return e?(0,xe.jsx)(le.List.EmptyView,{icon:le.Icon.Warning,title:"Failed to Load Pull Requests",description:P(e)}):(0,xe.jsx)(le.List.EmptyView,{title:"No pull requests found",actions:(0,xe.jsx)(le.ActionPanel,{children:(0,xe.jsx)(le.Action.Push,{title:"Create Pull Request",target:(0,xe.jsx)(At,{})})})})}var Z=require("@raycast/api"),Et=require("date-fns"),Ea=require("react");var Fe=require("react/jsx-runtime");function Ct({pullRequest:e,viewer:o,mutateList:t,sortQuery:n,setSortQuery:r,showAuthor:a=!1}){let b=new Date(e.updatedAt),p=(0,Ea.useMemo)(()=>Wt(e),[e]),s=a?$e(e):null,c=Le(e),u=Xt(e),y=[{text:(0,Et.format)(b,"MMM dd"),tooltip:`Updated: ${(0,Et.format)(b,"EEEE d MMMM yyyy 'at' HH:mm")}`}];if(y.unshift({text:{value:`${p}`,color:p>0?Z.Color.PrimaryText:Z.Color.SecondaryText},icon:Z.Icon.Bubble}),y.unshift(u??{icon:{source:Z.Icon.Circle,tintColor:Z.Color.SecondaryText},tooltip:"No review requested"}),e.repository.autoMergeAllowed&&e.autoMergeRequest&&y.unshift({tag:{value:"Auto-merge",color:Z.Color.Yellow}}),e.commits.nodes){let E=e.commits.nodes[0]?.commit.statusCheckRollup?.state,g=E?We(E):null;g&&y.unshift(g)}s&&y.splice(y.length-1,0,{icon:s.icon,tooltip:`Author: ${s.text}`});let m=[`${e.number}`];return e.author?.login&&m.push(e.author.login),(0,Fe.jsx)(Z.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:c.icon,tooltip:`Status: ${c.text}`},keywords:m,accessories:y,actions:(0,Fe.jsx)(Ne,{pullRequest:e,viewer:o,mutateList:t,sortQuery:n,setSortQuery:r,children:(0,Fe.jsx)(Z.Action.Push,{title:"Show Details",icon:Z.Icon.Sidebar,target:(0,Fe.jsx)(Re,{initialPullRequest:e,viewer:o,mutateList:t})})})},e.id)}var ce=require("@raycast/api");var Ue=require("react/jsx-runtime");function ft({setSelectedRepository:e,withAllRepositories:o=!0}){let{data:t}=tt();return(0,Ue.jsxs)(ce.List.Dropdown,{tooltip:"Select Repository",storeValue:!0,onChange:e,children:[o?(0,Ue.jsx)(ce.List.Dropdown.Item,{value:"",title:"All Repositories",icon:ce.Icon.List}):null,t&&t.length>0?(0,Ue.jsx)(ce.List.Dropdown.Section,{children:t.map(n=>(0,Ue.jsx)(ce.List.Dropdown.Item,{title:n.nameWithOwner,value:n.nameWithOwner,icon:{source:n.owner.avatarUrl,mask:ce.Image.Mask.Circle}},n.id))}):null]})}var he=require("@raycast/api"),Ua=require("@raycast/utils");var N=require("@raycast/api"),_a=require("@raycast/utils"),xa=require("date-fns");var ye=require("@raycast/api");function Ca(e){return e.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:ye.Color.SecondaryText},text:"Closed as not planned",color:ye.Color.Purple}:e.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:ye.Color.Purple},text:"Closed as completed",color:ye.Color.Purple}:e.closed?{icon:{source:"issue-closed.svg",tintColor:ye.Color.Purple},text:"Closed",color:ye.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:ye.Color.Green},text:"Open",color:ye.Color.Green}}function fa(e){return B(e.author)}var Da=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}];var l=require("@raycast/api"),at=require("@raycast/utils"),rt=require("react");var A=require("react/jsx-runtime");function Dt({issue:e,mutateList:o,mutateDetail:t,children:n,setSortQuery:r,sortQuery:a}){let{github:b}=C(),p=re();async function s(){o&&await o(),t&&await t()}async function c(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Reopening issue #${e.number}`}),await b.reopenIssue({nodeId:e.id}),await s(),await(0,l.showToast)({style:l.Toast.Style.Success,title:`Issue #${e.number} is now open`})}catch(x){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed reopening issue",message:P(x)})}}async function u(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Closing issue #${e.number} as completed`}),await b.closeIssue({nodeId:e.id,stateReason:"COMPLETED"}),await s(),await(0,l.showToast)({style:l.Toast.Style.Success,title:`Issue #${e.number} closed as completed`})}catch(x){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed closing issue as completed",message:P(x)})}}async function y(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Closing issue #${e.number} as not planned`}),await b.closeIssue({nodeId:e.id,stateReason:"NOT_PLANNED"}),await s(),await(0,l.showToast)({style:l.Toast.Style.Success,title:`Issue #${e.number} closed as not planned`})}catch(x){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed closing issue as not planned",message:P(x)})}}async function m(x){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Assigning to me"});let L=e.assignees.nodes?.filter(O=>!!O).map(O=>O?.id)??[];await b.changeIssueAssignees({issueId:e.id,assigneeIds:[...L,x]}),await s(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Assigned to me"})}catch(L){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed assigning to me",message:P(L)})}}async function E(x){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Un-assigning from me"});let L=e.assignees.nodes?.filter(O=>!!O).map(O=>O?.id)??[];await b.changeIssueAssignees({issueId:e.id,assigneeIds:L?.filter(O=>O!==x)}),await s(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Un-assigned from me"})}catch(L){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed un-assigning from me",message:P(L)})}}async function g(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Creating branch for issue #${e.number}`});let x=e.repository.defaultBranchRef?.target?.oid;if(!x)throw new Error("Repository default branch commit SHA is unavailable");let O=(await b.createLinkedBranch({input:{issueId:e.id,oid:x}})).createLinkedBranch?.linkedBranch?.ref?.name;await s(),O&&await(0,l.showToast)({style:l.Toast.Style.Success,title:`${O} is created`,primaryAction:{title:"Copy Branch Name",shortcut:l.Keyboard.Shortcut.Common.Copy,onAction:()=>l.Clipboard.copy(O)}})}catch(x){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed creating a branch",message:P(x)})}}async function V(x,L){if(await(0,l.confirmAlert)({icon:l.Icon.Trash,title:"Delete the branch",message:`${L} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:l.Alert.ActionStyle.Destructive}}))try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Deleting a branch"}),await b.deleteLinkedBranch({input:{linkedBranchId:x}}),await s(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Deleted the branch"})}catch(O){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed deleting the branch",message:P(O)})}}let k=B(p),Q=e.assignees.nodes?.some(x=>x?.isViewer),z=e.linkedBranches?.nodes?.length?e.linkedBranches.nodes[0]:null;return(0,A.jsxs)(l.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[n,(0,A.jsx)(l.Action.OpenInBrowser,{url:e.url}),(0,A.jsxs)(l.ActionPanel.Section,{children:[p?(0,A.jsx)(l.Action,{title:Q?"Unassign from Me":"Assign to Me",icon:k.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>Q?E(p.id):m(p.id)}):null,(0,A.jsx)(En,{issue:e,mutate:s}),(0,A.jsx)(Cn,{issue:e,mutate:s}),z?null:(0,A.jsx)(l.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>g()}),(0,A.jsx)(fn,{issue:e,mutate:s})]}),(0,A.jsx)(l.ActionPanel.Section,{children:e.closed?(0,A.jsx)(l.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:l.Color.Green},onAction:c}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(l.Action,{title:"Close Issue as Completed",style:l.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:l.Color.Red},onAction:u}),(0,A.jsx)(l.Action,{title:"Close Issue as Not Planned",style:l.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:l.Color.Red},onAction:y}),z?(0,A.jsx)(l.Action,{title:"Delete Issue Branch",style:l.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:l.Color.Red},onAction:()=>V(z?.id||"",z.ref?.name??"")}):null]})}),(0,A.jsxs)(l.ActionPanel.Section,{children:[(0,A.jsx)(l.Action.CopyToClipboard,{content:e.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,A.jsx)(l.Action.CopyToClipboard,{content:e.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,A.jsx)(l.Action.CopyToClipboard,{content:e.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,A.jsx)(l.Action.CopyToClipboard,{content:`[${e.title}](${e.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),z?.ref?.name?(0,A.jsx)(l.Action.CopyToClipboard,{content:z.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,A.jsxs)(l.ActionPanel.Section,{children:[(0,A.jsx)(Je,{data:Da,sortQuery:a,setSortQuery:r}),(0,A.jsx)(l.Action,{icon:l.Icon.ArrowClockwise,title:"Refresh",onAction:s,shortcut:l.Keyboard.Shortcut.Common.Refresh})]})]})}function En({issue:e,mutate:o}){let{github:t}=C(),[n,r]=(0,rt.useState)(!1),{data:a,isLoading:b}=(0,at.useCachedPromise)(async s=>t.repositoryCollaboratorsForIssues({owner:s.repository.owner.login,name:s.repository.name,issueNumber:s.number}),[e],{execute:n});async function p({id:s,text:c}){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Adding assignee",message:c});let u=a?.repository?.issue?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await t.changeIssueAssignees({issueId:e.id,assigneeIds:[...u,s]}),await o(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Added assignee",message:c})}catch(u){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed adding assignee",message:P(u)})}}return(0,A.jsx)(l.ActionPanel.Submenu,{title:"Add Assignee",icon:l.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>r(!0),children:b?(0,A.jsx)(l.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(s=>{if(!s)return null;let c=B(s);return(0,A.jsx)(l.Action,{title:c.text,icon:c.icon,onAction:()=>p({id:s.id,text:c.text})},s.id)})})}function Cn({issue:e,mutate:o}){let{github:t}=C(),[n,r]=(0,rt.useState)(!1),{data:a,isLoading:b}=(0,at.useCachedPromise)(async s=>t.repositoryProjectsForIssues({owner:s.repository.owner.login,name:s.repository.name,issueNumber:s.number}),[e],{execute:n});async function p({id:s,text:c}){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Adding to project",message:c}),await t.addIssueToProject({issueId:e.id,projectId:s}),await o(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Added to project",message:c})}catch(u){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed adding to project",message:P(u)})}}return(0,A.jsx)(l.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>r(!0),children:b?(0,A.jsx)(l.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(s=>s?(0,A.jsx)(l.Action,{title:s.title,onAction:()=>p({id:s.id,text:s.title})},s.id):null)})}function fn({issue:e,mutate:o}){let{github:t}=C(),[n,r]=(0,rt.useState)(!1),{data:a,isLoading:b}=(0,at.useCachedPromise)(async c=>t.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[e],{execute:n});async function p(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Removing milestone"}),await t.changeIssueMilestone({issueId:e.id,milestoneId:null}),await o(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed removing milestone",message:P(c)})}}async function s({id:c,text:u}){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Setting milestone",message:u}),await t.changeIssueMilestone({issueId:e.id,milestoneId:c}),await o(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Milestone set",message:u})}catch(y){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed setting milestone",message:P(y)})}}return(0,A.jsx)(l.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>r(!0),children:b?(0,A.jsx)(l.Action,{title:"Loading\u2026"}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(l.Action,{title:"No Milestone",onAction:()=>p()}),a?.repository?.milestones?.nodes?.map(c=>c?(0,A.jsx)(l.Action,{title:c.title,onAction:()=>s({id:c.id,text:c.title}),autoFocus:e.milestone?.id===c.id},c.id):null)]})})}var F=require("react/jsx-runtime");function _t({initialIssue:e,mutateList:o,isRoot:t=!1}){let{github:n}=C(),r=re(),{data:a,isLoading:b,mutate:p}=(0,_a.useCachedPromise)(async m=>(await n.issueDetails({nodeId:m})).node,[e.id],{initialData:e}),s=`# ${a.title}`;a?.body&&(s+=`

${a.body}`);let c=Ca(a),u=fa(a),y=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,F.jsx)(N.Detail,{isLoading:b,markdown:s,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,F.jsxs)(N.Detail.Metadata,{children:[(0,F.jsx)(N.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,F.jsx)(N.Detail.Metadata.TagList,{title:"Status",children:(0,F.jsx)(N.Detail.Metadata.TagList.Item,{...c})}),y?(0,F.jsx)(N.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:N.Color.PrimaryText},text:y}):null,a.updatedAt?(0,F.jsx)(N.Detail.Metadata.Label,{title:"Updated",text:(0,xa.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,F.jsx)(N.Detail.Metadata.Label,{title:"Author",...u}),a.assignees&&a.assignees.totalCount>0?(0,F.jsx)(N.Detail.Metadata.TagList,{title:Y(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(m=>{if(!m)return null;let E=B(m);return(0,F.jsx)(N.Detail.Metadata.TagList.Item,{...E},m.id)})}):null,a.labels&&a.labels.totalCount>0?(0,F.jsx)(N.Detail.Metadata.TagList,{title:Y(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(m=>m?(0,F.jsx)(N.Detail.Metadata.TagList.Item,{text:m.name,color:m.color},m.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,F.jsx)(N.Detail.Metadata.TagList,{title:Y(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(m=>m?(0,F.jsx)(N.Detail.Metadata.TagList.Item,{text:m.title},m.id):null)}):null,a.milestone?(0,F.jsx)(N.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,F.jsx)(Dt,{issue:a,viewer:r,mutateList:o,mutateDetail:p})})}var ve=require("react/jsx-runtime");function xt({nodeId:e,pullRequest:o=!1}){let{data:t,isLoading:n,error:r,revalidate:a}=(0,Ua.useCachedPromise)(async(b,p)=>{let{github:s}=C(),{node:c}=await s.widgetItem({nodeId:b});if(p&&c?.__typename==="PullRequest")return{pullRequest:c};if(!p&&c?.__typename==="Issue")return{issue:c};throw new Error(p?"Pull request unavailable":"Issue unavailable")},[e,o]);return t?.pullRequest?(0,ve.jsx)(Re,{initialPullRequest:t.pullRequest,isRoot:!0}):t?.issue?(0,ve.jsx)(_t,{initialIssue:t.issue,isRoot:!0}):(0,ve.jsx)(he.Detail,{isLoading:n,markdown:r?`# Couldn't Load Item

Try again to open this item.`:"",actions:r?(0,ve.jsx)(he.ActionPanel,{children:(0,ve.jsx)(he.Action,{title:"Retry",onAction:()=>a()})}):void 0})}var va=require("@raycast/api"),ha=require("@raycast/utils"),nt=require("date-fns"),Ta=require("lodash");function wa({repository:e,sortQuery:o,includeMentioned:t,includeAssigned:n,includeRecentlyClosed:r,includeReviewRequests:a,includeReviewed:b,includeDrafts:p,filterMode:s,repositoryList:c}){let{github:u}=C(),{data:y,...m}=(0,ha.useCachedPromise)(async(h,ee,K,Ie,ie,D,j,$,S,T)=>{let Me=`updated:>${(0,nt.format)((0,nt.subDays)(Date.now(),14),"yyyy-MM-dd")}`,ue=$?"":"draft:false",Te=la(S,T,h),{includeTeamReviewRequests:qa}=(0,va.getPreferenceValues)(),Ut=qa?"review-requested":"user-review-requested";return(await Promise.all([`is:pr author:@me archived:false is:open ${ue}`,...ie?[`is:pr author:@me archived:false is:closed ${Me}`]:[],...K?[`is:pr assignee:@me archived:false is:open ${ue}`]:[],...K&&ie?[`is:pr assignee:@me archived:false is:closed ${Me}`]:[],...Ie?[`is:pr mentions:@me archived:false is:open ${ue}`]:[],...Ie&&ie?[`is:pr mentions:@me archived:false is:closed ${Me}`]:[],...D?[`is:pr ${Ut}:@me archived:false is:open ${ue}`]:[],...D&&ie?[`is:pr ${Ut}:@me archived:false is:closed ${Me}`]:[],...j?[`is:pr reviewed-by:@me archived:false is:open ${ue}`]:[],...j&&ie?[`is:pr reviewed-by:@me archived:false is:closed ${Me}`]:[]].map(ot=>u.searchPullRequests({query:`${ot} ${ee} ${Te}`,numberOfItems:20})))).map(ot=>ot.search.edges?.map(it=>it?.node).filter(it=>it!=null))},[e,o,n,t,r,a,b,p,s,c]),E,g,V,k,Q,z,x,L,O,Pe;if(y){let h=0;E=y[h++],r&&(g=y[h++]),n&&(V=y[h++],r&&(k=y[h++])),t&&(Q=y[h++],r&&(z=y[h++])),a&&(x=y[h++],r&&(L=y[h++])),b&&(O=y[h++],r&&(Pe=y[h++]))}let Se=(0,Ta.uniqBy)([...g||[],...k||[],...z||[],...L||[],...Pe||[]],"id"),be=[];function Ee(h){let ee=h?.filter(K=>!be.includes(K.id));return be.push(...ee?.map(K=>K.id)??[]),ee}return{data:[{type:"Open",pullRequests:E},{type:"Assigned",pullRequests:V},{type:"Mentioned",pullRequests:Q},{type:"Review Requests",pullRequests:x},{type:"Reviewed",pullRequests:O},{type:"Recently Closed",pullRequests:Se}].filter(h=>h.pullRequests&&h.pullRequests.length>0).map(h=>{let ee=Ee(h.pullRequests),K=Y(ee?.length??0,"pull request",{withNumber:!0});return{...h,subtitle:K,pullRequests:ee}}),...m}}var de=require("react/jsx-runtime");function Dn(){let e=re(),[o,t]=(0,Ba.useState)(null),[n,r]=(0,Oa.useCachedState)("sort-query",Jt,{cacheNamespace:"github-my-pr"}),{includeAssigned:a,includeMentioned:b,includeReviewed:p,includeReviewRequests:s,includeRecentlyClosed:c,includeDrafts:u,repositoryFilterMode:y,repositoryList:m}=(0,ke.getPreferenceValues)(),{data:E,isLoading:g,mutate:V}=wa({repository:o,sortQuery:n,includeAssigned:a,includeMentioned:b,includeRecentlyClosed:c,includeDrafts:u,includeReviewRequests:s,includeReviewed:p,filterMode:y,repositoryList:m?.split(",").map(k=>k.trim())||[]});return(0,de.jsxs)(ke.List,{isLoading:g,searchBarPlaceholder:"Filter by title, number, or assignee",searchBarAccessory:(0,de.jsx)(ft,{setSelectedRepository:t}),children:[E.map(k=>(0,de.jsx)(ke.List.Section,{title:k.type,subtitle:k.subtitle,children:k.pullRequests?.map(Q=>(0,de.jsx)(Ct,{showAuthor:k.type!=="Open",pullRequest:Q,viewer:e,mutateList:V,sortQuery:n,setSortQuery:r},Q.id))},k.type)),(0,de.jsx)(Pt,{})]})}function _n({launchContext:e}){return e?.widgetNodeId?(0,de.jsx)(xt,{nodeId:e.widgetNodeId,pullRequest:!0}):(0,de.jsx)(Dn,{})}var xn=et(_n);
