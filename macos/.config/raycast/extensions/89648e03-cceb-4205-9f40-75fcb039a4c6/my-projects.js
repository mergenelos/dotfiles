"use strict";var Se=Object.create;var _=Object.defineProperty;var de=Object.getOwnPropertyDescriptor;var Ie=Object.getOwnPropertyNames;var be=Object.getPrototypeOf,Me=Object.prototype.hasOwnProperty;var ge=(r,o)=>{for(var e in o)_(r,e,{get:o[e],enumerable:!0})},N=(r,o,e,t)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of Ie(o))!Me.call(r,a)&&a!==e&&_(r,a,{get:()=>o[a],enumerable:!(t=de(o,a))||t.enumerable});return r};var me=(r,o,e)=>(e=r!=null?Se(be(r)):{},N(o||!r||!r.__esModule?_(e,"default",{value:r,enumerable:!0}):e,r)),Re=r=>N(_({},"__esModule",{value:!0}),r);var Vt={};ge(Vt,{default:()=>Ot});module.exports=Re(Vt);var pe=require("@raycast/api"),le=require("react");var l=require("@raycast/api"),I=require("react/jsx-runtime");function f({setClosed:r}){return(0,I.jsxs)(l.List.Dropdown,{tooltip:"Select Project State",storeValue:!0,onChange:r,defaultValue:"open",children:[(0,I.jsx)(l.List.Dropdown.Item,{title:"All",value:"all",icon:l.Icon.List},"All"),(0,I.jsx)(l.List.Dropdown.Item,{title:"Open",value:"open",icon:{source:l.Icon.Checkmark,tintColor:l.Color.Green}},"Open"),(0,I.jsx)(l.List.Dropdown.Item,{title:"Closed",value:"closed",icon:{source:l.Icon.Xmark,tintColor:l.Color.SecondaryText}},"Closed")]})}var j=require("@raycast/api"),F=require("react/jsx-runtime");function v(){return(0,F.jsx)(j.List.EmptyView,{title:"No projects found"})}var S=require("@raycast/api"),ne=require("date-fns");var m=require("@raycast/api");function k(r){return r?{icon:{source:r.avatarUrl??m.Icon.Person,mask:m.Image.Mask.Circle},text:(r.name?r.name:r.login)??"-"}:{icon:m.Icon.Person,text:"Unknown"}}function U(r){return k(r.creator)}var u=require("@raycast/api");var K=require("@octokit/rest"),Y=require("@raycast/api"),Z=require("@raycast/utils"),X=require("graphql-request");var i=me(require("graphql-tag")),R=i.default`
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
`,Ae=i.default`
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
  ${R}
`,c=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,A=i.default`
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
  ${c}
`,P=i.default`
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
  ${A}
  ${R}
  ${c}
`,Pe=i.default`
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
  ${A}
  ${R}
  ${c}
`,z=i.default`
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
`,G=i.default`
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
`,H=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Ee=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,Q=i.default`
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
  ${A}
  ${Ee}
`,T=i.default`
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
  ${R}
  ${A}
  ${c}
`,Ce=i.default`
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
  ${R}
  ${A}
  ${c}
`,De=i.default`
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
`,$=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,h=i.default`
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
`,_e=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Ue=i.default`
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
`,xe=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,fe=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,ve=i.default`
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
  ${Ae}
`,Te=i.default`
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
`,he=i.default`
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
  ${c}
`,we=i.default`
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
`,Be=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Pe}
`,Oe=i.default`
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
  ${P}
`,Ve=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${P}
`,qe=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Le=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Ne=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,je=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Fe=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ke=i.default`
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
  ${P}
`,ze=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${z}
`,Ge=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${G}
`,He=i.default`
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
  ${z}
  ${G}
`,Qe=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${H}
`,$e=i.default`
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
  ${H}
`,We=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Ke=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${Q}
`,Ye=i.default`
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
  ${T}
`,Ze=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ce}
`,Xe=i.default`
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
  ${c}
`,Je=i.default`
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
`,et=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${De}
`,tt=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,at=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,rt=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,nt=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,ot=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,it=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ut=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,st=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,pt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,lt=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,yt=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,ct=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,St=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,dt=i.default`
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
`,It=i.default`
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
  ${T}
`,bt=i.default`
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
  ${h}
`,Mt=i.default`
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
  ${h}
`,gt=i.default`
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
`,mt=i.default`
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
`,Rt=i.default`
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
  ${$}
  ${c}
`,At=i.default`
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
  ${$}
`,Pt=i.default`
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
  ${P}
`,Et=i.default`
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
  ${_e}
`,Ct=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Dt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,_t=i.default`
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
  ${h}
`,Ut=i.default`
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
  ${c}
  ${Q}
`,xt=i.default`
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
  ${c}
`,ft=i.default`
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
`,vt=i.default`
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
  ${T}
  ${P}
`,Tt=(r,o,e,t)=>r();function W(r,o=Tt){return{createLinkedBranch(e,t,a){return o(n=>r.request({document:Ue,variables:e,requestHeaders:{...t,...n},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,t,a){return o(n=>r.request({document:xe,variables:e,requestHeaders:{...t,...n},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,t,a){return o(n=>r.request({document:fe,variables:e,requestHeaders:{...t,...n},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,t,a){return o(n=>r.request({document:ve,variables:e,requestHeaders:{...t,...n},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,t,a){return o(n=>r.request({document:Te,variables:e,requestHeaders:{...t,...n},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,t,a){return o(n=>r.request({document:he,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,t,a){return o(n=>r.request({document:we,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,t,a){return o(n=>r.request({document:Be,variables:e,requestHeaders:{...t,...n},signal:a}),"issueDetails","query",e)},searchIssues(e,t,a){return o(n=>r.request({document:Oe,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssues","query",e)},issueByNumber(e,t,a){return o(n=>r.request({document:Ve,variables:e,requestHeaders:{...t,...n},signal:a}),"issueByNumber","query",e)},closeIssue(e,t,a){return o(n=>r.request({document:qe,variables:e,requestHeaders:{...t,...n},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,t,a){return o(n=>r.request({document:Le,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,t,a){return o(n=>r.request({document:Ne,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,t,a){return o(n=>r.request({document:je,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,t,a){return o(n=>r.request({document:Fe,variables:e,requestHeaders:{...t,...n},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,t,a){return o(n=>r.request({document:ke,variables:e,requestHeaders:{...t,...n},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,t,a){return o(n=>r.request({document:ze,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,t,a){return o(n=>r.request({document:Ge,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,t,a){return o(n=>r.request({document:He,variables:e,requestHeaders:{...t,...n},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,t,a){return o(n=>r.request({document:Qe,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,t,a){return o(n=>r.request({document:$e,variables:e,requestHeaders:{...t,...n},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,t,a){return o(n=>r.request({document:We,variables:e,requestHeaders:{...t,...n},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,t,a){return o(n=>r.request({document:Ke,variables:e,requestHeaders:{...t,...n},signal:a}),"projectDetails","query",e)},searchPullRequests(e,t,a){return o(n=>r.request({document:Ye,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,t,a){return o(n=>r.request({document:Ze,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,t,a){return o(n=>r.request({document:Xe,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,t,a){return o(n=>r.request({document:Je,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,t,a){return o(n=>r.request({document:et,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,t,a){return o(n=>r.request({document:tt,variables:e,requestHeaders:{...t,...n},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,t,a){return o(n=>r.request({document:at,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,t,a){return o(n=>r.request({document:rt,variables:e,requestHeaders:{...t,...n},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,t,a){return o(n=>r.request({document:nt,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,t,a){return o(n=>r.request({document:ot,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,t,a){return o(n=>r.request({document:it,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,t,a){return o(n=>r.request({document:ut,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,t,a){return o(n=>r.request({document:st,variables:e,requestHeaders:{...t,...n},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,t,a){return o(n=>r.request({document:pt,variables:e,requestHeaders:{...t,...n},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,t,a){return o(n=>r.request({document:lt,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,t,a){return o(n=>r.request({document:yt,variables:e,requestHeaders:{...t,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,t,a){return o(n=>r.request({document:ct,variables:e,requestHeaders:{...t,...n},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,t,a){return o(n=>r.request({document:St,variables:e,requestHeaders:{...t,...n},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,t,a){return o(n=>r.request({document:dt,variables:e,requestHeaders:{...t,...n},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,t,a){return o(n=>r.request({document:It,variables:e,requestHeaders:{...t,...n},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,t,a){return o(n=>r.request({document:bt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,t,a){return o(n=>r.request({document:Mt,variables:e,requestHeaders:{...t,...n},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,t,a){return o(n=>r.request({document:gt,variables:e,requestHeaders:{...t,...n},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,t,a){return o(n=>r.request({document:mt,variables:e,requestHeaders:{...t,...n},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,t,a){return o(n=>r.request({document:Rt,variables:e,requestHeaders:{...t,...n},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,t,a){return o(n=>r.request({document:At,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,t,a){return o(n=>r.request({document:Pt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,t,a){return o(n=>r.request({document:Et,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryReleases","query",e)},addStar(e,t,a){return o(n=>r.request({document:Ct,variables:e,requestHeaders:{...t,...n},signal:a}),"addStar","mutation",e)},removeStar(e,t,a){return o(n=>r.request({document:Dt,variables:e,requestHeaders:{...t,...n},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,t,a){return o(n=>r.request({document:_t,variables:e,requestHeaders:{...t,...n},signal:a}),"myStarredRepositories","query",e)},getViewer(e,t,a){return o(n=>r.request({document:Ut,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewer","query",e)},getViewerStats(e,t,a){return o(n=>r.request({document:xt,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,t,a){return o(n=>r.request({document:ft,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStatsDetails","query",e)},widgetItem(e,t,a){return o(n=>r.request({document:vt,variables:e,requestHeaders:{...t,...n},signal:a}),"widgetItem","query",e)}}}var w=null,B=null,J=null,ht=(0,Y.getPreferenceValues)();function wt({token:r,type:o}){let e=o==="personal"?`token ${r}`:`bearer ${r}`;J=r,w=W(new X.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),B=new K.Octokit({auth:r})}var ee=Z.OAuthService.github({personalAccessToken:ht.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:wt});function b(){if(!w||!B)throw new Error("GitHub clients not initialized");return{github:w,octokit:B,token:J}}function te(r){return r?.response?.errors?r.response.errors[0].message:r instanceof Error?r.message:String(r)}var ae=async(r,o,e=!1)=>{let{headers:t}=await o.request("GET /user"),a=(t["x-oauth-scopes"]||"").split(",").map(y=>y.trim()),n=Array.isArray(r)?r:[r];return e?n.every(y=>a.includes(y)):n.some(y=>a.includes(y))};var d=require("react/jsx-runtime");function E({project:r,children:o,mutateList:e,mutateDetail:t}){let{github:a,octokit:n}=b(),y=r.viewerCanClose||r.viewerCanReopen||r.viewerCanUpdate;async function x(){e&&await e(),t&&await t()}async function D(g){try{if(await(0,u.showToast)({style:u.Toast.Style.Animated,title:g?"Closing project":"Reopening project"}),!await ae(["project","project:write"],n)){let ye={style:u.Toast.Style.Failure,title:"Missing Scopes",message:'You need the "project" or "project:write" scopes to close or reopen a project. Please re-authenticate.',primaryAction:{title:"Re-authenticate",onAction:ce=>{(0,u.openExtensionPreferences)(),ce.hide()}}};await(0,u.showToast)(ye);return}await a.changeProjectStatus({projectId:r.id,closed:g}),await x(),await(0,u.showToast)({style:u.Toast.Style.Success,title:`Project "${r.title}" is now ${g?"closed":"reopened"}`})}catch(L){await(0,u.showToast)({style:u.Toast.Style.Failure,title:`Failed ${g?"closing":"reopening"} project`,message:te(L)})}}return(0,d.jsxs)(u.ActionPanel,{title:`Project: ${r.title}`,children:[o,(0,d.jsx)(u.Action.OpenInBrowser,{title:"Open in GitHub",icon:u.Icon.Globe,url:r.url}),y?(0,d.jsxs)(u.ActionPanel.Section,{children:[r.viewerCanClose&&r.viewerCanUpdate&&!r.closed?(0,d.jsx)(u.Action,{title:"Close Project",icon:u.Icon.Lock,shortcut:u.Keyboard.Shortcut.Common.Copy,style:u.Action.Style.Destructive,onAction:async()=>{await(0,u.confirmAlert)({title:"Close Project",message:"Are you sure you want to close this project?"})&&await D(!0)}}):null,r.viewerCanReopen&&r.viewerCanUpdate&&r.closed?(0,d.jsx)(u.Action,{title:"Reopen Project",icon:u.Icon.LockUnlocked,shortcut:u.Keyboard.Shortcut.Common.OpenWith,style:u.Action.Style.Destructive,onAction:async()=>{await(0,u.confirmAlert)({title:"Reopen Project",message:"Are you sure you want to reopen this project?"})&&await D(!1)}}):null]}):null]})}var s=require("@raycast/api"),re=require("@raycast/utils"),O=require("date-fns");var p=require("react/jsx-runtime");function V({project:r,mutateList:o}){let{github:e}=b(),{data:t,isLoading:a,mutate:n}=(0,re.useCachedPromise)(async D=>(await e.projectDetails({nodeId:D})).node,[r.id],{initialData:r}),y=U(t),x=`# ${t.title}

${t.readme??"> No README provided."}`;return(0,p.jsx)(s.Detail,{markdown:x,isLoading:a,navigationTitle:t.title,metadata:(0,p.jsxs)(s.Detail.Metadata,{children:[(0,p.jsx)(s.Detail.Metadata.Label,{title:"Project",text:t.title}),(0,p.jsx)(s.Detail.Metadata.Label,{title:"Description",text:t.shortDescription??"No description provided"}),(0,p.jsxs)(s.Detail.Metadata.TagList,{title:"Status",children:[(0,p.jsx)(s.Detail.Metadata.TagList.Item,{text:t.public?"Public":"Private",color:t.public?s.Color.Green:s.Color.Orange,icon:t.public?s.Icon.Globe:s.Icon.Lock}),(0,p.jsx)(s.Detail.Metadata.TagList.Item,{text:t.closed?"Closed":"Open",color:t.closed?s.Color.Red:s.Color.Green,icon:t.closed?s.Icon.Xmark:s.Icon.Checkmark})]}),t.updatedAt?(0,p.jsx)(s.Detail.Metadata.Label,{title:"Updated",text:(0,O.format)(new Date(t.updatedAt),"dd MMM yyyy, HH:mm")}):null,(0,p.jsx)(s.Detail.Metadata.Separator,{}),(0,p.jsx)(s.Detail.Metadata.Label,{title:"Creator",text:y.text,icon:y.icon}),t.createdAt?(0,p.jsx)(s.Detail.Metadata.Label,{title:"Created",text:(0,O.format)(new Date(t.createdAt),"dd MMM yyyy, HH:mm")}):null]}),actions:(0,p.jsx)(E,{project:t,mutateList:o,mutateDetail:n})})}var C=require("react/jsx-runtime");function q({project:r,mutateList:o}){let e=new Date(r.updatedAt),t=U(r),a=[{date:e,tooltip:`Updated: ${(0,ne.format)(e,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:t.icon,tooltip:`Creator: ${t.text}`}];return(0,C.jsx)(S.List.Item,{title:r.title,subtitle:r.shortDescription??"",icon:{value:{source:"project.svg",tintColor:r.closed?S.Color.Orange:S.Color.Green},tooltip:`Closed: ${r.closed?"Yes":"No"}`},accessories:a,actions:(0,C.jsx)(E,{project:r,mutateList:o,children:(0,C.jsx)(S.Action.Push,{title:"Show Details",icon:S.Icon.Sidebar,target:(0,C.jsx)(V,{project:r})})})})}var oe=require("@raycast/utils");var ie=(0,oe.withAccessToken)(ee);var ue=require("@raycast/utils");function se(r){let{github:o}=b();return(0,ue.useCachedPromise)(async e=>{let{viewer:t}=await o.getViewer();return e===null?t?.projectsV2?.nodes??[]:t?.projectsV2?.nodes?.filter(a=>a&&a.closed===e)??[]},[r])}var M=require("react/jsx-runtime");function Bt(){let[r,o]=(0,le.useState)("open"),{data:e,isLoading:t,mutate:a}=se(r==="all"?null:r==="closed");return(0,M.jsxs)(pe.List,{isLoading:t,searchBarPlaceholder:"Filter projects by name",searchBarAccessory:(0,M.jsx)(f,{setClosed:o}),children:[(e||[]).map(n=>(0,M.jsx)(q,{project:n,mutateList:a},`project-${n.id}-${n.closed?"closed":"open"}`)),(0,M.jsx)(v,{})]})}var Ot=ie(Bt);
